import { useEffect, useRef, useState, type KeyboardEvent, type PointerEvent as ReactPointerEvent } from "react";
import { edgeAt, moveTo, rowAt } from "./order.ts";

/** Quanto andar para o clique virar arraste. */
const THRESHOLD = 5;
/** A faixa em cada ponta da lista que a faz rolar, e quanto ela rola a cada passo. */
const EDGE = 24;
const SCROLL_STEP = 6;
const SCROLL_MS = 16;

/**
 * Arrastar os itens de uma lista vertical de linhas iguais. Enquanto o arraste dura, só a tela muda (`shown`); `save` recebe a ordem
 * nova uma vez, ao soltar, e o id de quem mudou de lugar. `Esc` desiste, e no toque a lista rola como sempre.
 */
export function useReorder<T extends { id: string }>(items: T[], save: (next: T[], id: string) => void) {
  const list = useRef<HTMLDivElement>(null);
  /** O item sob o ponteiro apertado, a altura em que o ponteiro está e se o clique já virou arraste. */
  const held = useRef<{ id: string; from: number; y: number; pointer: number; moved: boolean } | null>(null);
  const suppressClick = useRef(false);
  const [drag, setDrag] = useState<{ id: string; to: number } | null>(null);
  const shown = drag ? moveTo(items, drag.id, drag.to) : items;
  const dragging = drag?.id ?? null;

  const stop = () => {
    held.current = null;
    setDrag(null);
  };
  /** A linha em que o ponteiro está. */
  const target = () => {
    const rows = list.current?.children;
    if (!held.current || !rows?.length) return null;
    const first = rows[0].getBoundingClientRect();
    const pitch = rows.length > 1 ? rows[1].getBoundingClientRect().top - first.top : first.height;
    return rowAt(held.current.y - first.top, pitch, rows.length);
  };
  const follow = () => {
    const id = held.current?.id;
    const to = target();
    if (id === undefined || to === null) return;
    setDrag((prev) => (prev?.id === id && prev.to === to ? prev : { id, to }));
  };

  // Na janela, e não na linha: ao mudar de lugar ela sai do DOM e volta, e o navegador solta a captura do ponteiro.
  useEffect(() => {
    const onMove = (event: PointerEvent) => {
      const from = held.current;
      if (from?.pointer !== event.pointerId) return;
      // O botão foi solto onde a tela não viu.
      if (!(event.buttons & 1)) {
        suppressClick.current = false;
        return stop();
      }
      from.y = event.clientY;
      if (!from.moved) {
        if (Math.abs(from.y - from.from) < THRESHOLD) return;
        from.moved = true;
        suppressClick.current = true;
        // A lista não se move: com a captura nela, o desenho embaixo do ponteiro não recebe o arraste.
        list.current?.setPointerCapture(event.pointerId);
      }
      follow();
    };
    const onUp = (event: PointerEvent) => {
      // O navegador manda o clique logo depois de soltar: passado ele, o próximo é do usuário.
      if (suppressClick.current) setTimeout(() => { suppressClick.current = false; });
      const from = held.current;
      if (from?.pointer !== event.pointerId) return;
      from.y = event.clientY;
      const to = from.moved ? target() : null;
      if (to !== null) {
        const next = moveTo(items, from.id, to);
        if (next.some((item, i) => item !== items[i])) save(next, from.id);
      }
      stop();
    };
    const onCancel = (event: PointerEvent) => {
      suppressClick.current = false;
      if (held.current?.pointer === event.pointerId) stop();
    };
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    window.addEventListener("pointercancel", onCancel);
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointercancel", onCancel);
    };
  });

  useEffect(() => {
    if (!dragging) return;
    const onKey = (event: globalThis.KeyboardEvent) => { if (event.key === "Escape") stop(); };
    window.addEventListener("keydown", onKey, true);
    // Com o ponteiro parado perto da ponta, a lista segue rolando até o que está escondido.
    const scroll = setInterval(() => {
      if (!list.current || !held.current) return;
      const { top, bottom } = list.current.getBoundingClientRect();
      const way = edgeAt(held.current.y, top, bottom, EDGE);
      if (!way) return;
      list.current.scrollTop += way * SCROLL_STEP;
      follow();
    }, SCROLL_MS);
    return () => {
      window.removeEventListener("keydown", onKey, true);
      clearInterval(scroll);
    };
  }, [dragging]);

  const rowProps = (id: string) => ({
    onPointerDown: (event: ReactPointerEvent<HTMLElement>) => {
      suppressClick.current = false;
      if (event.button === 0 && event.pointerType !== "touch") held.current = { id, from: event.clientY, y: event.clientY, pointer: event.pointerId, moved: false };
    },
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
      if (to >= 0 && to < items.length) save(moveTo(items, id, to), id);
    },
  });
  return { list, shown, dragging, rowProps };
}
