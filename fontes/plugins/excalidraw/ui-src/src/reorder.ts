import { useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import { moveTo, rowAt } from "./order.ts";

/** Quanto andar para o clique virar arraste. */
const THRESHOLD = 5;

/**
 * Arrastar os itens de uma lista vertical de linhas iguais. Enquanto o arraste dura, só a tela muda (`shown`); `save` recebe a ordem
 * nova uma vez, ao soltar. `Esc` desiste, e no toque a lista rola como sempre.
 */
export function useReorder<T extends { id: string }>(items: T[], save: (next: T[]) => void) {
  const list = useRef<HTMLDivElement>(null);
  const start = useRef<{ id: string; y: number; pointer: number } | null>(null);
  const suppressClick = useRef(false);
  const [drag, setDrag] = useState<{ id: string; to: number } | null>(null);
  const shown = drag ? moveTo(items, drag.id, drag.to) : items;

  const stop = () => {
    start.current = null;
    setDrag(null);
  };
  useEffect(() => {
    if (!drag) return;
    const onKey = (event: globalThis.KeyboardEvent) => { if (event.key === "Escape") stop(); };
    window.addEventListener("keydown", onKey, true);
    return () => window.removeEventListener("keydown", onKey, true);
  }, [drag]);

  const rowProps = (id: string) => ({
    onPointerDown: (event: PointerEvent<HTMLElement>) => {
      suppressClick.current = false;
      if (event.button === 0 && event.pointerType !== "touch") start.current = { id, y: event.clientY, pointer: event.pointerId };
    },
    onPointerMove: (event: PointerEvent<HTMLElement>) => {
      const from = start.current;
      const rows = list.current?.children;
      if (!from || from.pointer !== event.pointerId || !rows?.length) return;
      if (!drag && Math.abs(event.clientY - from.y) < THRESHOLD) return;
      if (!drag) event.currentTarget.setPointerCapture(event.pointerId);
      suppressClick.current = true;
      const first = rows[0].getBoundingClientRect();
      const pitch = rows.length > 1 ? rows[1].getBoundingClientRect().top - first.top : first.height;
      const to = rowAt(event.clientY - first.top, pitch, rows.length);
      // Perto da ponta, a lista rola para alcançar o que está escondido.
      rows[to].scrollIntoView({ block: "nearest" });
      if (drag?.id !== from.id || drag.to !== to) setDrag({ id: from.id, to });
    },
    onPointerUp: () => {
      if (drag && shown.some((item, i) => item !== items[i])) save(shown);
      stop();
    },
    onPointerCancel: stop,
    // O navegador manda um clique ao soltar: ele abriria o quadro.
    onClickCapture: (event: { stopPropagation(): void }) => {
      if (suppressClick.current) event.stopPropagation();
      suppressClick.current = false;
    },
    onKeyDown: (event: KeyboardEvent) => {
      const step = event.key === "ArrowUp" ? -1 : event.key === "ArrowDown" ? 1 : 0;
      if (!event.altKey || !step) return;
      event.preventDefault();
      const to = items.findIndex((item) => item.id === id) + step;
      if (to >= 0 && to < items.length) save(moveTo(items, id, to));
    },
  });
  return { list, shown, dragging: drag?.id ?? null, rowProps };
}
