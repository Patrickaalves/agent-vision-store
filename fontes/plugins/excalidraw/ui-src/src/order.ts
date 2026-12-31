/** A lista com o item `id` na posição `to`. */
export function moveTo<T extends { id: string }>(items: T[], id: string, to: number): T[] {
  const item = items.find((one) => one.id === id);
  if (!item) return items;
  const rest = items.filter((one) => one !== item);
  return [...rest.slice(0, to), item, ...rest.slice(to)];
}

/** Em que linha está um ponto a `offset` px do começo da lista. Fora dela, vale a ponta mais próxima. */
export const rowAt = (offset: number, pitch: number, rows: number) => Math.max(0, Math.min(rows - 1, Math.floor(offset / pitch)));
