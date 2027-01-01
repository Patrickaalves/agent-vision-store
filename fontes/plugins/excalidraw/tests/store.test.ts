import assert from "node:assert/strict";
import { mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";
import { edgeAt, moveTo, orderSaver, rowAt } from "../ui-src/src/order.ts";
import { textsFor } from "../ui-src/src/texts.ts";
import { BoardStore, type ExcalidrawElement } from "../../../../packages/excalidraw-plugin/plugin/store.ts";
import { edgePoint, imageSize } from "../../../../packages/excalidraw-plugin/plugin/layout.ts";
import { catalog, invoke } from "../../../../packages/excalidraw-plugin/plugin/tools.ts";

function setup(t: { after: (fn: () => void) => void }) {
  const dir = mkdtempSync(join(tmpdir(), "excalidraw-"));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  return { dir, store: new BoardStore(dir) };
}
const box = (id: string, x = 0) => ({ id, type: "rectangle", x, y: 0 });

test("o editor e o agent mudam o mesmo quadro e nada se perde", (t) => {
  const { store } = setup(t);
  const { meta, scene } = store.create("A", [box("a"), box("b"), box("c")]);
  const opened = structuredClone(scene.elements);
  // O agent acrescenta um e apaga outro enquanto o usuário arrasta o primeiro.
  store.updateElements(meta.id, { add: [box("d")], remove: ["b"] });
  opened[0] = { ...opened[0], x: 50, version: opened[0].version + 1 };
  const saved = store.saveScene(meta.id, { elements: opened }, undefined, meta.updated_at);
  assert.equal(saved.merged, true);
  const visible = saved.scene.elements.filter((e) => !e.isDeleted);
  assert.deepEqual(visible.map((e) => [e.id, e.x]), [["a", 50], ["c", 0], ["d", 0]]);
  // Sem mudança no meio, vale a cena do editor.
  const next = store.saveScene(meta.id, { elements: [visible[0]] }, undefined, saved.meta.updated_at);
  assert.equal(next.merged, false);
  assert.equal(next.scene.elements.length, 1);
});

test("o texto sai com o que o Excalidraw exige, e o rótulo de uma forma vira um texto preso a ela", (t) => {
  const { store } = setup(t);
  const { meta, scene } = store.create("A", [{ ...box("a"), text: "Um" }, { id: "t", type: "text", x: 0, y: 0, text: "Solto" }]);
  const texts = scene.elements.filter((e) => e.type === "text");
  assert.equal(texts.length, 2);
  for (const e of texts) assert.ok(e.lineHeight === 1.25 && e.originalText === e.text && e.fontSize! > 0);
  const label = texts.find((e) => e.containerId === "a")!;
  assert.deepEqual(scene.elements[0].boundElements, [{ id: label.id, type: "text" }]);
  assert.equal(scene.elements[0].text, undefined);
  // Mudar o rótulo pela forma muda o mesmo texto.
  const next = store.updateElements(meta.id, { update: [{ id: "a", text: "Dois" }] }).scene.elements.filter((e) => e.containerId === "a");
  assert.deepEqual(next.map((e) => [e.id, e.text, e.originalText]), [[label.id, "Dois", "Dois"]]);
});

test("renomear não conta como mudança do desenho", (t) => {
  const { store } = setup(t);
  const { meta } = store.create("A");
  assert.equal(store.rename(meta.id, "B").updated_at, meta.updated_at);
  assert.equal(store.get(meta.id)?.meta.title, "B");
});

test("um índice ilegível é um erro, e não uma lista vazia que o próximo quadro grava por cima", (t) => {
  const { dir, store } = setup(t);
  store.create("A");
  writeFileSync(join(dir, "index.json"), "[{");
  assert.throws(() => store.create("B"));
  assert.equal(readdirSync(join(dir, "boards")).length, 1);
});

test("a captura só vale para um quadro que existe, e o id não sai da pasta", (t) => {
  const { store } = setup(t);
  assert.throws(() => store.saveSnapshot("naoexiste", "AAAA"));
  const reply = invoke(store, {}, "save_snapshot", { id: "../../x", png_base64: "AAAA" }, {});
  assert.equal(reply.isError, true);
});

test("o agent não vê o que foi apagado, nem as ferramentas do editor", (t) => {
  const { store } = setup(t);
  const { meta } = store.create("A", [box("a"), box("b")]);
  invoke(store, {}, "update_board", { id: meta.id, remove: ["a"] }, {});
  const reply = invoke(store, {}, "get_board", { id: meta.id }, {});
  const board = JSON.parse((reply.content[0] as { text: string }).text);
  assert.deepEqual(board.scene.elements.map((e: { id: string }) => e.id), ["b"]);
  assert.equal(board.meta.element_count, 1);
  const hidden = catalog().filter((tool) => (tool._meta?.ui as { visibility?: string[] } | undefined)?.visibility?.[0] === "app");
  assert.deepEqual(hidden.map((tool) => tool.name), ["save_snapshot", "load_scene", "get_preferences", "save_preferences", "save_file", "save_scene_part", "save_scene"]);
});

const drawn = (scene: { elements: ExcalidrawElement[] }) => scene.elements.filter((e) => !e.isDeleted);

test("o que só o editor cria é guardado como veio, também quando o agent o move", (t) => {
  const { store } = setup(t);
  const { meta, scene } = store.create("A", [box("a")]);
  const base = scene.elements[0];
  const elements = [
    { ...base, id: "img", type: "image", fileId: "f1", scale: [1, 1], crop: null, index: "a1" },
    { ...base, id: "quadro", type: "frame", name: "Etapa 1" },
    { ...base, id: "site", type: "embeddable", link: "https://example.com" },
  ];
  const files = { f1: { id: "f1", dataURL: "data:image/png;base64,AA" }, solto: { id: "solto" } };
  const saved = store.saveScene(meta.id, { elements: structuredClone(elements), files });
  assert.deepEqual(store.get(meta.id)!.scene.elements, elements);
  assert.deepEqual([Object.keys(saved.scene.files), saved.missing], [["f1"], []]);
  const moved = store.updateElements(meta.id, { update: [{ id: "img", x: 50 }] }).scene.elements[0];
  assert.deepEqual([moved.type, moved.x, moved.fileId, moved.index], ["image", 50, "f1", "a1"]);
  assert.throws(() => store.saveScene(meta.id, { elements: [{ type: "image" } as unknown as ExcalidrawElement] }), /sem `id`/);
});

test("a quebra automática não vira definitiva, e o texto novo do agent vale", (t) => {
  const { store } = setup(t);
  const { meta, scene } = store.create("A", [{ id: "t", type: "text", x: 0, y: 0, text: "um rótulo longo" }]);
  const wrapped = { ...scene.elements[0], text: "um rótulo\nlongo", originalText: "um rótulo longo" };
  store.saveScene(meta.id, { elements: [wrapped] });
  const read = () => store.get(meta.id)!.scene.elements[0];
  assert.deepEqual([read().text, read().originalText], ["um rótulo\nlongo", "um rótulo longo"]);
  store.updateElements(meta.id, { update: [{ id: "t", x: 9 }] });
  assert.equal(read().originalText, "um rótulo longo");
  store.updateElements(meta.id, { update: [{ id: "t", text: "outro" }] });
  assert.equal(read().originalText, "outro");
});

test("o rótulo acompanha a forma que o agent move, redimensiona ou remove", (t) => {
  const { store } = setup(t);
  const { meta, scene } = store.create("A", [{ ...box("a"), text: "Um" }]);
  const label = scene.elements.find((e) => e.type === "text")!;
  const next = store.updateElements(meta.id, { update: [{ id: "a", x: 500, width: 280 }] }).scene.elements;
  const moved = next.find((e) => e.id === label.id)!;
  assert.deepEqual([moved.x, moved.y, moved.version > label.version], [label.x + 550, label.y, true]);
  const removed = store.updateElements(meta.id, { remove: ["a", label.id] });
  assert.deepEqual([drawn(removed.scene), removed.ignored], [[], []]);
});

test("um traço à mão sem pontos válidos é recusado, e o válido sai com o que o Excalidraw lê", (t) => {
  const { store } = setup(t);
  const line = (points?: unknown) => [{ id: "f", type: "freedraw", x: 0, y: 0, points }];
  for (const points of [undefined, [], [[0, 0]], [[0, 0], [1]], [[0, 0], [1, "2"]], [[0, 0], null], "0,0"]) {
    assert.throws(() => store.create("A", line(points)), /points/);
  }
  const { scene } = store.create("A", line([[0, 0], [30, -10], [10, 20]]));
  const { width, height, pressures, simulatePressure } = scene.elements[0];
  assert.deepEqual([width, height, pressures, simulatePressure], [30, 30, [], true]);
  assert.equal(store.list().length, 1);
});

test("os ids que não existem voltam para o agent, e sem mudança o quadro não conta como alterado", (t) => {
  const { store } = setup(t);
  const { meta } = store.create("A", [box("a")]);
  const call = (args: Record<string, unknown>) => JSON.parse((invoke(store, {}, "update_board", { id: meta.id, ...args }, {}).content[0] as { text: string }).text);
  const wrong = call({ update: [{ id: "x", x: 1 }], remove: ["y"] });
  assert.deepEqual([wrong.ignored, wrong.meta.updated_at], [["y", "x"], meta.updated_at]);
  assert.equal(call({ update: [{ id: "a", x: 1 }] }).ignored, undefined);
  assert.deepEqual(call({ remove: ["a"] }).ignored, undefined);
  assert.deepEqual(call({ remove: ["a"] }).ignored, ["a"]);
});

test("o apagado sai do arquivo depois de um dia", (t) => {
  const { store } = setup(t);
  const { meta, scene } = store.create("A", [box("a"), box("b"), box("c")]);
  const [a, b, c] = scene.elements;
  const old = Date.now() - 25 * 60 * 60 * 1000;
  const saved = store.saveScene(meta.id, { elements: [{ ...a, updated: old }, { ...b, isDeleted: true, updated: old }, { ...c, isDeleted: true }] });
  assert.deepEqual(saved.scene.elements.map((e) => e.id), ["a", "c"]);
});

test("a imagem do quadro avisa quando é de uma versão anterior, e a atrasada não troca a nova", (t) => {
  const { store } = setup(t);
  const { meta } = store.create("A", [box("a")]);
  const image = () => invoke(store, {}, "get_board_image", { id: meta.id }, {});
  const snap = (png: string, updated_at: string) => invoke(store, {}, "save_snapshot", { id: meta.id, png_base64: png, updated_at }, {});
  assert.equal(image().isError, true);
  snap("AAAA", meta.updated_at);
  assert.deepEqual(image().content.map((c) => c.type), ["image"]);
  const next = store.updateElements(meta.id, { add: [box("b")] }).meta;
  assert.deepEqual(image().content.map((c) => c.type), ["text", "image"]);
  snap("BBBB", next.updated_at);
  snap("AAAA", meta.updated_at);
  assert.deepEqual(image().content, [{ type: "image", data: "BBBB", mimeType: "image/png" }]);
  store.updateElements(meta.id, { remove: ["a", "b"] });
  assert.equal(image().isError, true);
});

test("um quadro grande cabe na resposta do agent sem os pontos dos traços", (t) => {
  const { store } = setup(t);
  const points = Array.from({ length: 60_000 }, (_, i) => [i, i % 7]);
  const { meta } = store.create("A", [{ id: "f", type: "freedraw", x: 0, y: 0, points }, box("a")]);
  const reply = invoke(store, {}, "get_board", { id: meta.id }, {});
  assert.ok(!reply.isError && JSON.stringify(reply).length < 512 * 1024);
  const { elements } = JSON.parse((reply.content[0] as { text: string }).text).scene;
  assert.deepEqual([elements[0].points, elements[0].points_omitted, elements[1].id], [undefined, 60_000, "a"]);
});

const byId = (elements: ExcalidrawElement[], id: string) => elements.find((e) => e.id === id)!;
/** As duas pontas da seta, no quadro. */
const ends = (arrow: ExcalidrawElement) => [arrow.points![0]!, arrow.points!.at(-1)!].map(([x, y]) => [arrow.x + x, arrow.y + y]);

test("a seta presa encosta nas formas, e as duas guardam a ligação", (t) => {
  const { store } = setup(t);
  // Cada forma tem 180 x 90. A seta vem antes delas na lista.
  const { scene } = store.create("A", [{ id: "s", type: "arrow", from: "a", to: "b", text: "vai" }, box("a"), box("b", 400)]);
  const arrow = byId(scene.elements, "s");
  assert.deepEqual(ends(arrow), [[186, 45], [394, 45]]);
  assert.deepEqual([arrow.startBinding, arrow.endBinding], [{ elementId: "a", focus: 0, gap: 6 }, { elementId: "b", focus: 0, gap: 6 }]);
  for (const id of ["a", "b"]) assert.deepEqual(byId(scene.elements, id).boundElements, [{ id: "s", type: "arrow" }]);
  const label = scene.elements.find((e) => e.containerId === "s")!;
  assert.equal(label.x + label.width / 2, 290);
  assert.equal("from" in arrow || "to" in arrow, false);
});

test("a ponta sai pela borda de cada tipo de forma", (t) => {
  const { store } = setup(t);
  const shape = (type: string) => store.create("A", [{ id: "a", type, x: 0, y: 0, width: 100, height: 100 }]).scene.elements[0]!;
  const near = ([x, y]: number[]) => [Math.round(x!), Math.round(y!)];
  assert.deepEqual(near(edgePoint(shape("rectangle"), [150, 150])), [104, 104]);
  assert.deepEqual(near(edgePoint(shape("ellipse"), [150, 150])), [90, 90]);
  assert.deepEqual(near(edgePoint(shape("diamond"), [150, 150])), [79, 79]);
  assert.deepEqual(near(edgePoint(shape("rectangle"), [50, 50])), [50, -6]);
});

test("a seta e o rótulo dela acompanham a forma que o agent move, e soltam a que ele apaga", (t) => {
  const { store } = setup(t);
  const { meta } = store.create("A", [box("a"), box("b", 400), { id: "s", type: "arrow", from: "a", to: "b", text: "vai" }]);
  let { scene } = store.updateElements(meta.id, { update: [{ id: "b", x: 0, y: 400 }] });
  assert.deepEqual(ends(byId(scene.elements, "s")), [[90, 96], [90, 394]]);
  const label = scene.elements.find((e) => e.containerId === "s")!;
  assert.deepEqual([label.x + label.width / 2, label.y + label.height / 2].map(Math.round), [90, 245]);
  ({ scene } = store.updateElements(meta.id, { remove: ["b"] }));
  assert.equal(byId(scene.elements, "s").endBinding, null);
  assert.equal((byId(scene.elements, "s").startBinding as { elementId: string }).elementId, "a");
  // Solta à mão: a forma também esquece a seta.
  ({ scene } = store.updateElements(meta.id, { update: [{ id: "s", from: null }] }));
  assert.equal(byId(scene.elements, "s").startBinding, null);
  assert.deepEqual(byId(scene.elements, "a").boundElements, []);
});

test("uma ligação errada é recusada, e o quadro fica como estava", (t) => {
  const { store } = setup(t);
  const { meta } = store.create("A", [box("a"), box("b", 400)]);
  const add = (element: Record<string, unknown>) => () => store.updateElements(meta.id, { add: [element] });
  assert.throws(add({ id: "s", type: "arrow", from: "a", to: "sumiu" }), /não pode ligar `sumiu`/);
  assert.throws(add({ id: "s", type: "arrow", from: "a", to: "a" }), /a ela mesma/);
  assert.throws(add({ id: "r", type: "rectangle", from: "a" }), /só valem numa seta/);
  assert.throws(add({ id: "m", type: "frame", children: ["nada"] }), /não pode ter `nada`/);
  assert.equal(store.get(meta.id)!.scene.elements.length, 2);
  assert.equal(store.get(meta.id)!.meta.updated_at, meta.updated_at);
});

test("a seta em cotovelo, que só o editor traça, fica como o usuário deixou", (t) => {
  const { store } = setup(t);
  const { meta, scene } = store.create("A", [box("a"), box("b", 400), { id: "s", type: "arrow", from: "a", to: "b" }]);
  const elements = scene.elements.map((e) => (e.id === "s" ? { ...e, elbowed: true, version: e.version + 1 } : e));
  store.saveScene(meta.id, { elements });
  const after = store.updateElements(meta.id, { update: [{ id: "b", y: 300 }] }).scene.elements;
  assert.deepEqual(byId(after, "s").points, byId(elements, "s").points);
});

test("a moldura se ajusta ao que tem dentro, leva tudo junto e solta quando sai", (t) => {
  const { store } = setup(t);
  const { meta, scene } = store.create("A", [{ ...box("a"), text: "Um" }, box("b", 300), box("fora", 900), { id: "m", type: "frame", name: "Entrada", children: ["a", "b"] }]);
  const frame = byId(scene.elements, "m");
  assert.deepEqual([frame.name, frame.x, frame.y, frame.width, frame.height], ["Entrada", -24, -24, 528, 138]);
  const label = scene.elements.find((e) => e.containerId === "a")!;
  assert.deepEqual(["a", "b", "fora", label.id].map((id) => byId(scene.elements, id).frameId), ["m", "m", null, "m"]);
  let next = store.updateElements(meta.id, { update: [{ id: "m", x: 76 }] }).scene.elements;
  assert.deepEqual(["a", "b", "fora"].map((id) => byId(next, id).x), [100, 400, 900]);
  assert.equal(byId(next, label.id).x, label.x + 100);
  // A lista é completa: quem não está nela sai.
  next = store.updateElements(meta.id, { update: [{ id: "m", children: ["b"] }] }).scene.elements;
  assert.deepEqual(["a", "b", label.id].map((id) => byId(next, id).frameId), [null, "m", null]);
  next = store.updateElements(meta.id, { remove: ["m"] }).scene.elements;
  assert.deepEqual([byId(next, "b").frameId, byId(next, "b").isDeleted], [null, false]);
});

test("traço, transparência, link e grupo valem, e um valor desconhecido vira o padrão", (t) => {
  const { store } = setup(t);
  const { scene } = store.create("A", [
    { ...box("a"), text: "Um", strokeStyle: "dashed", opacity: 40, link: "https://exemplo.com", groupIds: ["g"] },
    { ...box("b"), strokeStyle: "ondulado", fillStyle: "x", opacity: 900 },
  ]);
  const [a, b] = [byId(scene.elements, "a"), byId(scene.elements, "b")];
  assert.deepEqual([a.strokeStyle, a.opacity, a.link, a.groupIds], ["dashed", 40, "https://exemplo.com", ["g"]]);
  assert.deepEqual([b.strokeStyle, b.fillStyle, b.opacity], ["solid", "solid", 100]);
  assert.deepEqual(scene.elements.find((e) => e.containerId === "a")!.groupIds, ["g"]);
});

const png = (width: number, height: number) => {
  const data = Buffer.alloc(32);
  Buffer.from("89504e470d0a1a0a", "hex").copy(data);
  data.writeUInt32BE(width, 16);
  data.writeUInt32BE(height, 20);
  return data;
};

test("a imagem entra com a proporção do arquivo, e só com o que o daemon entregou", (t) => {
  const { store } = setup(t);
  const { meta } = store.create("A", [box("a")]);
  const images = { path: { mime_type: "image/png", data: png(960, 480).toString("base64") } };
  const add = (args: object, context: object = { images }) => {
    const result = invoke(store, {}, "add_image", { id: meta.id, path: "tela.png", x: 10, y: 20, ...args }, context);
    return { error: result.isError, reply: result.isError ? null : JSON.parse(String(result.content[0]!.text)) };
  };
  assert.deepEqual([add({}).reply.element.width, add({}).reply.element.height], [480, 240]);
  assert.equal(add({ width: 100 }).reply.element.height, 50);
  assert.equal(add({}, {}).error, true);
  assert.equal(add({ frameId: "nada" }).error, true);
  const { scene } = store.get(meta.id)!;
  const added = scene.elements.filter((e) => e.type === "image");
  assert.equal(added.length, 3);
  // O mesmo arquivo é guardado uma vez só.
  assert.deepEqual(Object.keys(scene.files), [added[0]!.fileId]);
});

test("o tamanho sai do cabeçalho de cada formato", () => {
  assert.deepEqual(imageSize(png(3, 4), "image/png"), { width: 3, height: 4 });
  assert.deepEqual(imageSize(Buffer.from("474946383961" + "0500" + "0600", "hex"), "image/gif"), { width: 5, height: 6 });
  assert.deepEqual(imageSize(Buffer.from("ffd8" + "ffe00004aaaa" + "ffc0001108" + "0008" + "0007" + "0301", "hex"), "image/jpeg"), { width: 7, height: 8 });
  assert.deepEqual(imageSize(Buffer.from('<?xml version="1.0"?><svg viewBox="0 0 30 20" stroke-width="2">'), "image/svg+xml"), { width: 30, height: 20 });
  assert.equal(imageSize(Buffer.from("x"), "image/avif"), null);
});

test("a cópia leva as imagens e muda sem mexer no original", (t) => {
  const { store } = setup(t);
  const { meta } = store.create("Mapa", [box("a")]);
  store.addImage(meta.id, { mimeType: "image/png", base64: png(10, 10).toString("base64") }, {});
  const copy = store.duplicate(meta.id);
  assert.equal(copy.title, "Mapa (cópia)");
  store.updateElements(copy.id, { remove: ["a"] });
  assert.equal(byId(store.get(meta.id)!.scene.elements, "a").isDeleted, false);
  assert.equal(Object.keys(store.get(copy.id)!.scene.files).length, 1);
  assert.equal(store.list().length, 2);
});

test("o agent recebe só o que serve para mudar o desenho, e pode pedir uma parte", (t) => {
  const { store } = setup(t);
  const { meta } = store.create("A", [
    { ...box("a"), text: "Início" }, box("b", 400), box("solta", 900),
    { id: "s", type: "arrow", from: "a", to: "b", text: "vai" },
    { id: "m", type: "frame", name: "Etapa", children: ["b"] },
  ]);
  const read = (args = {}) => {
    const { missing, scene } = JSON.parse((invoke(store, {}, "get_board", { id: meta.id, ...args }, {}).content[0] as { text: string }).text);
    return { missing, elements: scene.elements as Record<string, unknown>[] };
  };
  const { elements } = read();
  const of = (id: string) => elements.find((e) => e.id === id)!;
  assert.deepEqual(of("solta"), { id: "solta", type: "rectangle", x: 900, y: 0, width: 180, height: 90 });
  const { from, to, points } = of("s");
  assert.deepEqual([from, to, points], ["a", "b", undefined]);
  assert.deepEqual([of("m").name, of("b").frameId], ["Etapa", "m"]);
  assert.equal(elements.find((e) => e.containerId === "a")!.text, "Início");
  // O que ele leu serve para mudar: os ids são os mesmos.
  assert.deepEqual(store.updateElements(meta.id, { update: [{ id: "solta", x: 950 }] }).ignored, []);

  // Um elemento vem com o rótulo e com as setas presas a ele (e o rótulo delas).
  const part = read({ ids: ["a", "sumiu"] });
  assert.deepEqual(part.missing, ["sumiu"]);
  assert.deepEqual(part.elements.map((e) => e.text ?? e.id).sort(), ["Início", "a", "s", "vai"]);

  const full = read({ full: true }).elements;
  assert.ok("versionNonce" in full[0]! && JSON.stringify(elements).length * 3 < JSON.stringify(full).length);
});

test("a visão geral de um quadro grande deixa a aparência de fora e diz como pedi-la", (t) => {
  const { store } = setup(t);
  const { meta } = store.create("A", Array.from({ length: 600 }, (_, i) => ({ ...box(`e${i}`, i * 200), strokeColor: "#1971c2", backgroundColor: "#e7f5ff", groupIds: ["g"] })));
  const read = (args = {}) => JSON.parse((invoke(store, {}, "get_board", { id: meta.id, ...args }, {}).content[0] as { text: string }).text);
  const all = read();
  assert.equal(all.scene.elements.length, 600);
  assert.ok(/`ids`/.test(all.note) && !("strokeColor" in all.scene.elements[0]));
  const one = read({ ids: ["e7"] });
  assert.deepEqual([one.note, one.scene.elements[0].strokeColor], [undefined, "#1971c2"]);
});

test("a lista fica na ordem que o usuário deu: editar não muda o lugar, e o novo entra no fim", (t) => {
  const { dir, store } = setup(t);
  const [a, b, c] = ["A", "B", "C"].map((title) => store.create(title, [box("x")]).meta);
  const titles = (from = store) => from.list().map((board) => board.title).join("");
  assert.equal(titles(), "ABC");
  assert.deepEqual(store.reorder([c.id, a.id, b.id, "sumiu", c.id]).ignored, ["sumiu"]);
  assert.equal(titles(), "CAB");
  assert.equal(store.get(c.id)?.meta.updated_at, c.updated_at);
  store.updateElements(b.id, { add: [box("y")] });
  store.rename(a.id, "a");
  store.duplicate(c.id, "D");
  store.create("E");
  assert.equal(titles(new BoardStore(dir)), "CaBDE");
  // Só os citados trocam de lugar entre si, e apagar um não mexe nos outros.
  store.reorder([b.id, c.id]);
  assert.equal(titles(), "BaCDE");
  store.delete(a.id);
  store.create("F");
  assert.equal(titles(), "BCDEF");
});

test("quem vem da versão sem posição mantém a ordem que via, também depois de editar", (t) => {
  const { dir } = setup(t);
  const old = (id: string, updated_at: string) => ({ id, title: id, project_id: null, created_at: updated_at, updated_at, element_count: 0 });
  writeFileSync(join(dir, "index.json"), JSON.stringify([old("velho", "2026-01-01"), old("novo", "2026-03-01"), old("meio", "2026-02-01")]));
  assert.deepEqual(new BoardStore(dir).list().map((board) => board.id), ["novo", "meio", "velho"]);
  const store = new BoardStore(dir);
  store.saveScene("velho", { elements: [] });
  assert.deepEqual(store.list().map((board) => board.id), ["novo", "meio", "velho"]);
});

test("o agent reordena os quadros do projeto sem mexer nos dos outros", (t) => {
  const { store } = setup(t);
  const make = (title: string, project: string | null) => store.create(title, [], project).meta.id;
  const [a, , b] = [make("A", "p1"), make("X", "p2"), make("B", "p1")];
  const reply = invoke(store, {}, "reorder_boards", { ids: [b, a] }, { project_id: "p1" } as never);
  assert.deepEqual(JSON.parse((reply.content?.[0] as { text: string }).text).boards.map((board: { title: string }) => board.title), ["B", "A"]);
  assert.equal(store.list().map((board) => board.title).join(""), "BXA");
  assert.equal(invoke(store, {}, "reorder_boards", {}, {} as never).isError, true);
});

test("arrastar leva o quadro à linha do ponteiro, e fora da lista vale a ponta", () => {
  const items = ["a", "b", "c"].map((id) => ({ id }));
  const order = (id: string, to: number) => moveTo(items, id, to).map((item) => item.id).join("");
  assert.deepEqual([order("a", 2), order("c", 0), order("b", 1), order("z", 0)], ["bca", "cab", "abc", "abc"]);
  assert.deepEqual([rowAt(-30, 34, 3), rowAt(40, 34, 3), rowAt(900, 34, 3)], [0, 1, 2]);
});

test("quem voltou à 0.2.4 e duplicou um quadro recebe posições sem repetição, na ordem em que a lista estava", (t) => {
  const { dir, store } = setup(t);
  const [a, , c] = ["A", "B", "C"].map((title) => store.create(title).meta);
  // A 0.2.4 copia todos os campos, também a posição que ela não conhece, e cria sem posição.
  const index = store.list();
  const copy = { ...a, id: "copia", title: "a", updated_at: "2099-01-01" };
  const { position: _, ...created } = { ...a, id: "criado", title: "D" };
  writeFileSync(join(dir, "index.json"), JSON.stringify([...index, copy]));
  const titles = (from: BoardStore) => from.list().map((board) => board.title).join("");
  const back = new BoardStore(dir);
  assert.equal(titles(back), "AaBC");
  assert.deepEqual(back.list().map((board) => board.position), [0, 1, 2, 3]);
  back.reorder(["copia", a.id, c.id]);
  assert.equal(titles(back), "aABC");
  writeFileSync(join(dir, "index.json"), JSON.stringify([...index, copy, created]));
  assert.equal(titles(new BoardStore(dir)), "AaBCD");
});

test("um índice que a migração não entende não impede o plugin de abrir, e fica como está", (t) => {
  const { dir } = setup(t);
  const path = join(dir, "index.json");
  const board = (id: string) => ({ id, title: id, project_id: null, created_at: "2026-01-01", element_count: 0 });
  for (const index of [[null, board("a")], [{ ...board("a"), position: 0 }, 5], [board("a"), board("b")]]) {
    const saved = JSON.stringify(index);
    writeFileSync(path, saved);
    assert.doesNotThrow(() => new BoardStore(dir));
    assert.equal(readFileSync(path, "utf8"), saved);
  }
});

/** Um `orderSaver` com os pedidos na mão: cada um espera por `ok` ou `fail`. */
function orders() {
  const log: string[] = [];
  const waiting: { ok: (reply: string) => void; fail: (error: Error) => void }[] = [];
  const ask = (what: string) => {
    log.push(what);
    return new Promise<string>((ok, fail) => waiting.push({ ok, fail }));
  };
  const save = orderSaver<string>({
    send: (ids) => ask(`grava ${ids.join("")}`), reload: () => ask("relê"),
    show: (reply) => log.push(`mostra ${reply}`), fail: (error) => log.push((error as Error).message),
  });
  const answer = async (how: "ok" | "fail", value: string) => {
    if (how === "ok") waiting.shift()!.ok(value);
    else waiting.shift()!.fail(new Error(value));
    await new Promise((resolve) => setImmediate(resolve));
  };
  return { log, save: (order: string) => save([...order]), answer };
}

test("mudar a ordem depressa grava uma por vez, e só a resposta da última vale", async () => {
  const { log, save, answer } = orders();
  const done = save("BAC");
  void save("BCA");
  void save("CBA");
  assert.deepEqual(log, ["grava BAC"]);
  await answer("ok", "BAC");
  assert.deepEqual(log, ["grava BAC", "grava CBA"]);
  await answer("ok", "CBA");
  await done;
  void save("ABC");
  assert.deepEqual(log.slice(2), ["mostra CBA", "grava ABC"]);
});

test("se uma gravação da ordem falha, a seguinte ainda vai; se é a última, vale a do arquivo", async () => {
  const { log, save, answer } = orders();
  void save("BAC");
  const done = save("BCA");
  await answer("fail", "erro 1");
  await answer("fail", "erro 2");
  assert.deepEqual(log, ["grava BAC", "grava BCA", "erro 2", "relê"]);
  // Pedida durante a releitura: o que foi lido já é velho.
  void save("CAB");
  await answer("ok", "ABC");
  await answer("ok", "CAB");
  await done;
  assert.deepEqual(log.slice(4), ["grava CAB", "mostra CAB"]);
});

test("a lista rola com o ponteiro perto da ponta ou fora dela, e o leitor de tela ouve o lugar novo", () => {
  assert.deepEqual([90, 110, 200, 290, 900].map((y) => edgeAt(y, 100, 300, 24)), [-1, -1, 0, 1, 1]);
  assert.equal(textsFor("pt-BR").moved("Quadro A", 3, 5), "Quadro A, posição 3 de 5");
  assert.equal(textsFor("en-US").moved("Board A", 3, 5), "Board A, position 3 of 5");
});

test("as configurações do quadro ficam gravadas, e o traço vale para o que o agent cria", (t) => {
  const { dir, store } = setup(t);
  const call = (from: BoardStore, name: string, args: Record<string, unknown> = {}, config: Record<string, unknown> = {}) =>
    JSON.parse((invoke(from, config, name, args, {}).content[0] as { text: string }).text);
  assert.deepEqual(call(store, "get_preferences"), { theme: "app", roughness: 1 });
  assert.deepEqual(call(store, "save_preferences", { theme: "light" }), { theme: "light", roughness: 1 });
  assert.deepEqual(call(store, "save_preferences", { roughness: 0 }), { theme: "light", roughness: 0 });
  const reopened = new BoardStore(dir);
  assert.deepEqual(call(reopened, "get_preferences"), { theme: "light", roughness: 0 });
  const { meta } = call(reopened, "create_board", { title: "A", elements: [box("a")] });
  assert.equal(reopened.get(meta.id)!.scene.elements[0].roughness, 0);
  assert.equal(call(reopened, "load_scene", { id: meta.id }).roughness, 0);
});

test("entre a configuração do app e a do quadro, vale a escolhida por último", (t) => {
  const { store } = setup(t);
  const app = { theme: "dark", roughness: 0 } as const;
  assert.deepEqual(store.preferences(app), app);
  assert.deepEqual(store.savePreferences({ roughness: 2 }, app), { theme: "dark", roughness: 2 });
  assert.deepEqual(store.savePreferences({ theme: "light" }, app), { theme: "light", roughness: 2 }, "mudar o tema não mexe no traço");
  assert.deepEqual(store.preferences({ ...app, roughness: 1 }), { theme: "light", roughness: 1 }, "o traço mudou depois, no app");
  assert.deepEqual(store.preferences({ ...app, theme: "app" }), { theme: "app", roughness: 2 }, "o tema mudou depois, no app");
});

test("a configuração do plugin no app chega ao quadro", (t) => {
  const { store } = setup(t);
  const { meta } = store.create("A");
  const config = { theme: "light", default_roughness: "2" };
  const call = (name: string, args = {}) => JSON.parse((invoke(store, config, name, args, {}).content[0] as { text: string }).text);
  assert.deepEqual(call("get_preferences"), { theme: "light", roughness: 2 });
  const { theme, roughness } = call("load_scene", { id: meta.id });
  assert.deepEqual([theme, roughness], ["light", 2]);
});

test("preferência inválida é recusada, e um arquivo ilegível não impede o quadro de abrir", (t) => {
  const { dir, store } = setup(t);
  const app = { theme: "app", roughness: 1 } as const;
  assert.throws(() => store.savePreferences({ theme: "roxo" }, app), /Tema/);
  assert.throws(() => store.savePreferences({ roughness: 9 }, app), /Traço/);
  writeFileSync(join(dir, "preferences.json"), "{");
  assert.deepEqual(store.preferences(app), app);
});
