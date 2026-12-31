/** A lista com o item `id` na posição `to`. */
export function moveTo<T extends { id: string }>(items: T[], id: string, to: number): T[] {
  const item = items.find((one) => one.id === id);
  if (!item) return items;
  const rest = items.filter((one) => one !== item);
  return [...rest.slice(0, to), item, ...rest.slice(to)];
}

/** Em que linha está um ponto a `offset` px do começo da lista. Fora dela, vale a ponta mais próxima. */
export const rowAt = (offset: number, pitch: number, rows: number) => Math.max(0, Math.min(rows - 1, Math.floor(offset / pitch)));

/** Para onde a lista rola com o ponteiro na altura `y`: -1 perto do topo ou acima dele, 1 perto do fim ou abaixo, 0 no meio. */
export const edgeAt = (y: number, top: number, bottom: number, edge: number) => (y < top + edge ? -1 : y > bottom - edge ? 1 : 0);

/**
 * Grava uma ordem por vez, para a última pedida ser também a última a chegar ao arquivo. A que ficou velha na espera nem é enviada, e
 * a resposta só vale (`show`) se nada foi pedido depois dela. Se a última falhar, vale o que `reload` ler. A promessa termina quando
 * não há mais o que gravar.
 */
export function orderSaver<R>(on: {
  send: (ids: string[]) => Promise<R>;
  reload: () => Promise<R>;
  show: (reply: R) => void;
  fail: (error: unknown) => void;
}): (ids: string[]) => Promise<void> {
  let next: string[] | null = null;
  let running: Promise<void> | null = null;
  const run = async () => {
    while (next) {
      const ids = next;
      next = null;
      try {
        const reply = await on.send(ids);
        if (!next) on.show(reply);
      } catch (error) {
        if (next) continue;
        on.fail(error);
        const reply = await on.reload().catch(() => null);
        if (reply && !next) on.show(reply);
      }
    }
    running = null;
  };
  return (ids) => {
    next = ids;
    return (running ??= run());
  };
}
