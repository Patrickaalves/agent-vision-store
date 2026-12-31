"""As regras da vitrine: o que a loja conta de cada pacote, as coleções e os destaques. Fica em `vitrine/`, fora dos pacotes.

- **Só informa.** O que um pacote pede e faz o app lê dos itens dele, nunca daqui.
- **Trocar um texto ou um print não pede versão nova**: nada disto entra no arquivo do pacote.
- **Todo pacote tem página**, e ela conta o que mudou na versão de agora.
- **Toda imagem vem em par**, uma para o modo claro (`-light.webp`) e outra para o escuro (`-dark.webp`), do mesmo tamanho.
"""
from datetime import date
import hashlib
import re

SEMVER = re.compile(r"(0|[1-9]\d{0,5})\.(0|[1-9]\d{0,5})\.(0|[1-9]\d{0,5})")
ID = re.compile(r"[a-z][a-z0-9]*(-[a-z0-9]+)*")
FILE = re.compile(r"[a-z][a-z0-9-]{0,30}")
# O app recusa imagem acima de 1 MiB. Aqui o limite é menor, porque a tela da loja abre muitas de uma vez.
MAX_IMAGE = 200 * 1024
WIDTH = (900, 2000)
COVERS = {
    "text": ("before", "title", "text"),
    "document": ("title", "note", "heading", "text"),
    "question": ("ask", "tool", "answer"),
    "flow": ("steps",),
    "image": ("file", "alt"),
}
LONGEST = {"text": 120, "document": 160, "question": 120}


def _good(value, most, lines=False):
    plain = isinstance(value, str) and 0 < len(value) <= most and value == value.strip()
    return plain and (value.replace("\n", " ") if lines else value).isprintable()


def _both(value, most, lines=False):
    return isinstance(value, dict) and set(value) == {"pt", "en"} and all(_good(text, most, lines) for text in value.values())


def webp_size(data):
    """A largura e a altura de um WebP parado, ou `None`."""
    if len(data) < 30 or data[:4] != b"RIFF" or data[8:12] != b"WEBP" or int.from_bytes(data[4:8], "little") + 8 != len(data):
        return None
    kind = data[12:16]
    if kind == b"VP8X":
        if data[20] & 0b10:  # animado
            return None
        return int.from_bytes(data[24:27], "little") + 1, int.from_bytes(data[27:30], "little") + 1
    if kind == b"VP8 " and data[23:26] == b"\x9d\x01\x2a":
        return int.from_bytes(data[26:28], "little") & 0x3FFF, int.from_bytes(data[28:30], "little") & 0x3FFF
    if kind == b"VP8L" and data[20] == 0x2F:
        bits = int.from_bytes(data[21:25], "little")
        return (bits & 0x3FFF) + 1, (bits >> 14 & 0x3FFF) + 1
    return None


class _Page:
    """Uma página enquanto é lida: os problemas, os arquivos usados e as imagens que vão para o ar."""

    def __init__(self, files):
        self.files, self.found, self.used, self.media = files, [], set(), {}

    def need(self, good, message):
        if not good:
            self.found.append(message)
        return bool(good)

    def shot(self, value, where):
        """O par claro e escuro, com o texto de quem não vê a imagem."""
        if not self.need(isinstance(value.get("file"), str) and FILE.fullmatch(value["file"]), f"{where}: `file` é o começo do nome, sem `-light.webp`"):
            return None
        self.need(_both(value.get("alt"), 160), f"{where}: `alt` em `pt` e `en`, até 160 caracteres")
        out, sizes = {"alt": value.get("alt")}, set()
        for mode in ("light", "dark"):
            name = f"{value['file']}-{mode}.webp"
            data = self.files.get(name)
            if not self.need(data is not None, f"{where}: falta `{name}`"):
                continue
            self.used.add(name)
            size = webp_size(data)
            if self.need(size, f"{name}: não é um WebP parado"):
                sizes.add(size)
                self.need(WIDTH[0] <= size[0] <= WIDTH[1], f"{name}: tem {size[0]} px de largura; use de {WIDTH[0]} a {WIDTH[1]}")
            self.need(len(data) <= MAX_IMAGE, f"{name}: passa de {MAX_IMAGE >> 10} KiB")
            sha256 = hashlib.sha256(data).hexdigest()
            self.media[sha256] = data
            out[mode] = {"sha256": sha256, "size": len(data)}
        self.need(len(sizes) < 2, f"{where}: a imagem clara e a escura precisam ter o mesmo tamanho")
        return out

    def cover(self, value):
        kind = value.get("kind") if isinstance(value, dict) else None
        if not self.need(kind in COVERS, f"capa: `kind` é um destes: {', '.join(COVERS)}"):
            return None
        if not self.need(set(value) == {"kind", *COVERS[kind]}, f"capa `{kind}`: os campos são {', '.join(COVERS[kind])}"):
            return None
        if kind == "image":
            return {"kind": kind, "image": self.shot(value, "capa")}
        if kind == "flow":
            steps = value["steps"]
            shaped = isinstance(steps, list) and 0 < len(steps) <= 4 and all(isinstance(column, list) and 0 < len(column) <= 3 for column in steps)
            good = shaped and all(isinstance(step, dict) and {"name"} <= set(step) <= {"name", "strong"} and _both(step["name"], 40) for column in steps for step in column)
            if not self.need(good, "capa `flow`: de 1 a 4 colunas, com 1 a 3 passos de `name` em `pt` e `en`, até 40 caracteres"):
                return None
            return {"kind": kind, "steps": [[{"name": step["name"], "strong": step.get("strong") == "true"} for step in column] for column in steps]}
        for name in COVERS[kind]:
            good = _good(value[name], 60) if name == "tool" else _both(value[name], LONGEST[kind])
            self.need(good, f"capa: `{name}` em `pt` e `en`, até {LONGEST[kind]} caracteres" if name != "tool" else "capa: `tool` é o nome da ferramenta")
        return dict(value)

    def changes(self, value, version):
        shape = isinstance(value, list) and value and all(isinstance(one, dict) and set(one) == {"version", "date", "notes"} for one in value)
        if not self.need(shape, "`changes`: cada versão tem `version`, `date` e `notes`"):
            return []
        number = [tuple(map(int, one["version"].split("."))) if SEMVER.fullmatch(str(one["version"])) else None for one in value]
        self.need(value[0]["version"] == version, f"`changes`: conte primeiro o que mudou na {version}, a versão de agora")
        self.need(None not in number and all(a > b for a, b in zip(number, number[1:])), "`changes`: da versão mais nova para a mais antiga, sem repetir")
        for one in value:
            try:
                good = date.fromisoformat(one["date"]).isoformat() == one["date"]
            except (TypeError, ValueError):
                good = False
            self.need(good, f"`changes` {one['version']}: `date` como 2026-12-31")
            notes = one["notes"]
            self.need(isinstance(notes, list) and 0 < len(notes) <= 10 and all(_both(note, 200) for note in notes), f"`changes` {one['version']}: de 1 a 10 `notes`, em `pt` e `en`, até 200 caracteres")
        return value


def page(data, files, version):
    """A página de um pacote. `data` é o `page.yaml` lido, e `files`, os arquivos ao lado dele. Devolve os problemas, a página e as imagens."""
    if not isinstance(data, dict) or not {"about", "changes"} <= set(data) <= {"about", "uses", "example", "cover", "shots", "changes"}:
        return ["page.yaml: os campos são `about` e `changes`, e, se houver, `uses`, `example`, `cover` e `shots`"], {}, {}
    read = _Page(files)
    read.need(_both(data["about"], 600), "`about`: `pt` e `en`, até 600 caracteres")
    uses, example, shots = data.get("uses", []), data.get("example"), data.get("shots", [])
    read.need(isinstance(uses, list) and len(uses) <= 6 and all(_both(one, 160) for one in uses), "`uses`: até 6, em `pt` e `en`, até 160 caracteres")
    if example is not None:
        good = isinstance(example, dict) and set(example) == {"ask", "answer"} and _both(example["ask"], 200) and _both(example["answer"], 600, lines=True)
        read.need(good, "`example`: `ask`, até 200 caracteres, e `answer`, até 600, em `pt` e `en`")
    cover = read.cover(data["cover"]) if "cover" in data else None
    shaped = read.need(isinstance(shots, list) and len(shots) <= 4 and all(isinstance(one, dict) and set(one) == {"file", "alt"} for one in shots), "`shots`: até 4, com `file` e `alt`")
    out = {
        "about": data["about"], "uses": uses, "example": example, "cover": cover,
        "shots": [read.shot(one, "print") for one in shots] if shaped else [], "changes": read.changes(data["changes"], version),
    }
    read.found += [f"{name}: a página não usa este arquivo" for name in sorted(set(files) - read.used)]
    return read.found, out, read.media


def home(data, looks):
    """As coleções e os destaques. `looks` diz, de cada pacote da loja, se ele só muda a aparência."""
    if not isinstance(data, dict) or set(data) != {"featured", "collections"} or not all(isinstance(value, list) for value in data.values()):
        return ["os campos são as listas `featured` e `collections`"], [], []
    found = []
    for one in data["featured"]:
        good = isinstance(one, dict) and {"id"} <= set(one) <= {"id", "title", "text"} and one["id"] in looks
        if not good or "title" in one and not _both(one["title"], 60) or "text" in one and not _both(one["text"], 240):
            found.append("`featured`: `id` de um pacote e, se quiser, `title` (até 60) e `text` (até 240) em `pt` e `en`")
    if len(data["featured"]) != 3:
        found.append("`featured`: são três, o primeiro maior")
    seen = set()
    for one in data["collections"]:
        if not isinstance(one, dict) or set(one) != {"id", "name", "summary", "about", "packages"} or not ID.fullmatch(str(one["id"])) or one["id"] in seen:
            found.append("`collections`: cada uma tem `id` próprio, `name`, `summary`, `about` e `packages`")
            continue
        seen.add(one["id"])
        if not (_both(one["name"], 40) and _both(one["summary"], 120) and _both(one["about"], 400)):
            found.append(f"{one['id']}: `name` (até 40), `summary` (até 120) e `about` (até 400) em `pt` e `en`")
        inside = one["packages"]
        shaped = isinstance(inside, list) and all(isinstance(entry, dict) and set(entry) == {"id", "why"} and _both(entry["why"], 160) for entry in inside)
        names = [entry["id"] for entry in inside] if shaped else []
        if not 2 <= len(names) <= 12 or len(set(names)) != len(names):
            found.append(f"{one['id']}: de 2 a 12 pacotes, sem repetir, cada um com `id` e `why` em `pt` e `en`, até 160 caracteres")
        elif missing := [name for name in names if name not in looks]:
            found.append(f"{one['id']}: não está na loja: {', '.join(missing)}")
        elif len({looks[name] for name in names}) > 1:
            # O que muda a aparência se experimenta, e o resto se lê antes: a tela pergunta uma coisa só.
            found.append(f"{one['id']}: o que muda a aparência não vai na mesma coleção que o resto")
    return found, data["collections"], data["featured"]
