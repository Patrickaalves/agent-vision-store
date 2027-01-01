import { useEffect, useRef, useState, type ReactNode } from "react";
import type { Texts } from "./texts.ts";

export interface Preferences {
  theme: "app" | "light" | "dark";
  roughness: number;
}

/** Uma escolha entre poucas: botões de rádio do navegador, que já trazem as setas do teclado e o leitor de tela. */
function Choice<T extends string | number>({ name, label, value, options, onChange }: {
  name: string; label: string; value: T; options: [T, string][]; onChange: (value: T) => void;
}) {
  return (
    <fieldset className="av-choice">
      <legend>{label}</legend>
      <div>
        {options.map(([option, text]) => (
          <label key={option}>
            <input type="radio" name={name} checked={option === value} onChange={() => onChange(option)} />
            <span>{text}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

/** O botão da barra e o painel que ele abre. Fecha com Esc ou ao clicar fora. */
export function Settings({ t, icon, value, onChange }: {
  t: Texts; icon: ReactNode; value: Preferences; onChange: (change: Partial<Preferences>) => void;
}) {
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!open) return;
    root.current?.querySelector<HTMLInputElement>("input:checked")?.focus();
    const outside = (event: PointerEvent) => {
      if (!root.current?.contains(event.target as Node)) setOpen(false);
    };
    // Na captura: o Excalidraw também usa o Esc.
    const escape = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      event.stopPropagation();
      setOpen(false);
      button.current?.focus();
    };
    window.addEventListener("pointerdown", outside, true);
    window.addEventListener("keydown", escape, true);
    return () => {
      window.removeEventListener("pointerdown", outside, true);
      window.removeEventListener("keydown", escape, true);
    };
  }, [open]);
  return (
    <div className="av-settings" ref={root}>
      <button ref={button} className="av-btn" title={t.settings} aria-label={t.settings} aria-expanded={open} onClick={() => setOpen((v) => !v)}>
        {icon}<span className="av-label">{t.settings}</span>
      </button>
      {open && (
        // As teclas daqui não são atalhos do desenho: as setas moveriam o que está selecionado.
        <div className="av-settings-panel" role="group" aria-label={t.settings} onKeyDown={(event) => event.stopPropagation()}>
          <Choice name="av-theme" label={t.theme} value={value.theme} onChange={(theme) => onChange({ theme })}
            options={[["app", t.themes.app], ["light", t.themes.light], ["dark", t.themes.dark]]} />
          <Choice name="av-stroke" label={t.stroke} value={value.roughness} onChange={(roughness) => onChange({ roughness })}
            options={t.strokes.map((text, i): [number, string] => [i, text])} />
          <p>{t.strokeHint}</p>
        </div>
      )}
    </div>
  );
}
