"""As regras dos visuais do Mundo, dos mascotes e dos ícones: o formato, a medida de cada imagem e os lugares dentro do desenho.

O formato é o do app (`app/src/lib/skins.ts`, no agent-vision), e o app confere de novo ao instalar. Aqui se confere também o que só dá
para ver com a imagem na mão.
"""
import re
import struct
import xml.etree.ElementTree as ElementTree

PIECES = ("house", "tower", "mill", "cloud", "flag", "crates", "tent", "boat", "mail")
MOODS = ("thinking", "writing", "reading", "command", "working", "asking", "background", "retry", "done", "failed", "resting", "stalled")
HOME = ("house", "mill", "tower")
PLACES = ("corner", "sky", "dock", "mail", "flag")
# Os visuais que vêm com o app e podem emprestar o que falta.
BASES = ("island", "pixel")
HEX = re.compile(r"#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})")
FILTER = re.compile(r"(brightness|saturate|contrast|sepia)\((\d*\.?\d+)\)|hue-rotate\(\d+deg\)")
IMAGE = re.compile(r"[A-Za-z0-9_][A-Za-z0-9_.-]*\.(png|svg)")
SVG = "{http://www.w3.org/2000/svg}"
# Só desenho: nada que rode, busque, anime sozinho ou traga HTML.
SVG_TAGS = {SVG + tag for tag in (
    "svg", "g", "defs", "path", "rect", "circle", "ellipse", "line", "polyline", "polygon", "linearGradient", "radialGradient", "stop",
    "clipPath", "mask", "pattern", "use", "symbol", "title", "desc")}


def png_size(data):
    return struct.unpack(">II", data[16:24]) if data[:8] == b"\x89PNG\r\n\x1a\n" and data[12:16] == b"IHDR" else None


def svg_problems(data):
    """O que há num SVG além de desenho, e a medida dele (`viewBox` a partir de 0 0)."""
    if b"<!DOCTYPE" in data or b"<!ENTITY" in data or b"<?xml-stylesheet" in data:
        return ["o SVG não pode ter DOCTYPE, entidade nem folha de estilo"], None
    try:
        root = ElementTree.fromstring(data)
    except ElementTree.ParseError as error:
        return [f"o SVG não abre: {error}"], None
    found = []
    for node in root.iter():
        if node.tag not in SVG_TAGS:
            found.append(f"o SVG tem `{str(node.tag).rpartition('}')[2]}`, que não é aceito")
        for name, value in node.attrib.items():
            short = name.rpartition("}")[2].lower()
            outside = re.search(r"url\(\s*['\"]?(?!#)", value) or (short == "href" and not value.startswith("#"))
            if short.startswith("on") or short == "style" or outside:
                found.append(f"o SVG tem o atributo `{short}`, que não é aceito")
    box = re.fullmatch(r"0 0 (\d+(?:\.\d+)?) (\d+(?:\.\d+)?)", root.attrib.get("viewBox", ""))
    if not box:
        found.append("o SVG precisa de `viewBox` a partir de 0 0")
    return sorted(set(found)), tuple(map(float, box.groups())) if box else None


# O lado de um ícone em PNG. Menos que isso fica borrado na janela, e mais só pesa.
ICON = (128, 1024)
MAX_ICON = 256 * 1024


def icon(name, data):
    """Um ícone do app: uma imagem quadrada. O app a desenha em 128 px para a janela e a bandeja."""
    if name.endswith(".svg"):
        found, size = svg_problems(data)
    else:
        size = png_size(data) if name.endswith(".png") else None
        found = [] if size else ["o ícone é um .svg ou um .png"]
        if size and not all(ICON[0] <= side <= ICON[1] for side in size):
            found.append(f"o ícone em PNG tem de {ICON[0]} a {ICON[1]} px de lado")
    if size and size[0] != size[1]:
        found.append(f"o ícone precisa ser quadrado, e este tem {size[0]:g}x{size[1]:g}")
    if len(data) > MAX_ICON:
        found.append(f"o ícone passa de {MAX_ICON >> 10} KiB")
    return found


class _Reader:
    """Junta os problemas em vez de parar no primeiro."""

    def __init__(self, images):
        self.images, self.found, self.used, self.sizes = images, [], set(), {}

    def fields(self, value, where, required, optional=()):
        if not isinstance(value, dict):
            self.found.append(f"{where}: esperado um grupo de campos")
            return {}
        self.found += [f"{where}: falta `{name}`" for name in required if name not in value]
        self.found += [f"{where}: campo desconhecido `{name}`" for name in value if name not in (*required, *optional)]
        return {name: value[name] for name in (*required, *optional) if name in value}

    def number(self, value, where, low, high, whole=False):
        good = isinstance(value, (int, float)) and not isinstance(value, bool) and low <= value <= high and (not whole or value == int(value))
        if not good:
            self.found.append(f"{where}: esperado um número de {low} a {high}")
        return value if good else None

    def spot(self, value, where, size=None):
        good = isinstance(value, list) and len(value) == 2 and all(isinstance(n, (int, float)) and not isinstance(n, bool) and 0 <= n <= 8192 for n in value)
        if not good:
            self.found.append(f"{where}: esperado [x, y]")
        elif size and not (value[0] <= size[0] and value[1] <= size[1]):
            self.found.append(f"{where}: {value} cai fora do desenho, que tem {size}")
        return value if good else None

    def pair(self, value, where):
        if not isinstance(value, list) or len(value) != 2 or not all(isinstance(color, str) and HEX.fullmatch(color) for color in value):
            self.found.append(f"{where}: esperadas duas cores `#rrggbb`, a do dia e a da noite")

    def art(self, name, where, size):
        """A imagem existe, é só desenho e tem a medida que o manifesto diz (`size`, já com quadros e densidade)."""
        if not isinstance(name, str) or not IMAGE.fullmatch(name) or name not in self.images:
            self.found.append(f"{where}: a imagem `{name}` não está ao lado do manifesto (só .png e .svg)")
            return
        self.used.add(name)
        if name not in self.sizes:
            data = self.images[name]
            if name.endswith(".svg"):
                wrong, measured = svg_problems(data)
            else:
                measured = png_size(data)
                wrong = [] if measured else ["não é um PNG"]
            self.found += [f"{name}: {problem}" for problem in wrong]
            self.sizes[name] = measured
        measured = self.sizes[name]
        if measured and size and tuple(measured) != tuple(size):
            self.found.append(f"{where}: `{name}` mede {'x'.join(f'{n:g}' for n in measured)}, e o manifesto pede {'x'.join(f'{n:g}' for n in size)}")

    def piece(self, value, where, density, required=(), optional=("foot", "frames", "seconds", "light", "seats")):
        got = self.fields(value, where, ("art", "size", *required), ("night", *optional))
        size = self.spot(got.get("size"), f"{where}.size")
        frames = self.number(got.get("frames", 1), f"{where}.frames", 1, 60, whole=True)
        if "seconds" in got:
            self.number(got["seconds"], f"{where}.seconds", 0.1, 60)
        whole = (size[0] * frames * density, size[1] * density) if size and frames else None
        for name in ("art", "night"):
            if name in got:
                self.art(got[name], f"{where}.{name}", whole)
        for name in ("foot", "light"):
            if name in got:
                self.spot(got[name], f"{where}.{name}", size)
        for at, seat in enumerate(got["seats"] if isinstance(got.get("seats"), list) else []):
            self.spot(seat, f"{where}.seats[{at}]", size)
        return got, size, whole

    def places(self, value, where, names, size):
        for name, spot in self.fields(value, where, names).items():
            self.spot(spot, f"{where}.{name}", size)


def _scale(reader, got):
    for name in ("scale", "density"):
        if name in got:
            reader.number(got[name], name, 0.1, 60)
    if "pixelated" in got and not isinstance(got["pixelated"], bool):
        reader.found.append("pixelated: esperado true ou false")
    density = got.get("density", 1)
    return density if isinstance(density, (int, float)) and not isinstance(density, bool) else 1


def skin(data, images):
    """Um `skin.json`. Sem `base`, ele precisa trazer tudo."""
    reader = _Reader(images)
    whole = ("sea", "trail", "home", "terrains", "pieces")
    based = isinstance(data, dict) and "base" in data
    got = reader.fields(data, "skin", () if based else whole, ("base", "scale", "density", "pixelated", "water", "night", *(whole if based else ())))
    if based and got["base"] not in BASES:
        reader.found.append(f"base: um destes: {', '.join(BASES)}")
    density = _scale(reader, got)
    for name in ("sea", "trail"):
        if name in got:
            reader.pair(got[name], name)
    night = got.get("night")
    if night is not None and not (isinstance(night, str) and all(FILTER.fullmatch(part) for part in night.split(" "))):
        reader.found.append("night: só brightness, saturate, contrast, sepia e hue-rotate, como `brightness(.62) saturate(.9)`")
    if "water" in got:
        reader.piece(got["water"], "water", density, optional=())
    if "home" in got:
        home, size, _ = reader.piece(got["home"], "home", density, ("places",), ("foot",))
        reader.places(home.get("places"), "home.places", HOME, size)
    counts = []
    terrains = got.get("terrains", [])
    if "terrains" in got and (not isinstance(terrains, list) or not 0 < len(terrains) <= 12):
        reader.found.append("terrains: de 1 a 12 terrenos")
        terrains = []
    for at, terrain in enumerate(terrains):
        where = f"terrains[{at}]"
        read, size, whole_size = reader.piece(terrain, where, density, ("spots", "places"), ("foot", "lands"))
        spots = read.get("spots")
        if not isinstance(spots, list) or not 0 < len(spots) <= 60:
            reader.found.append(f"{where}.spots: de 1 a 60 lugares")
            spots = []
        for number, spot in enumerate(spots):
            reader.spot(spot, f"{where}.spots[{number}]", size)
        counts.append(len(spots))
        reader.places(read.get("places"), f"{where}.places", PLACES, size)
        lands = read.get("lands", {})
        for name, land in (lands.items() if isinstance(lands, dict) else []):
            for look, file in reader.fields(land, f"{where}.lands.{name}", ("art",), ("night",)).items():
                reader.art(file, f"{where}.lands.{name}.{look}", whole_size)
    if counts != sorted(counts):
        reader.found.append("terrains: vão do menor para o maior, pelo número de lugares")
    if "pieces" in got:
        for name, piece in reader.fields(got["pieces"], "pieces", () if based else PIECES, PIECES if based else ()).items():
            reader.piece(piece, f"pieces.{name}", density)
    return reader.found, {"spec": data}, reader.used


def mascot(data, images):
    """Um mascote: uma imagem com os gestos em fila, na ordem de `moods`, e os quadros de cada gesto juntos."""
    reader = _Reader(images)
    got = reader.fields(data, "mascote", ("art", "size", "moods"), ("foot", "frames", "seconds", "scale", "density", "pixelated"))
    density = _scale(reader, got)
    moods = got.get("moods")
    if not isinstance(moods, list) or any(mood not in MOODS for mood in moods) or len(set(moods)) != len(moods) or "resting" not in moods:
        reader.found.append(f"moods: gestos sem repetir, com `resting`, entre {', '.join(MOODS)}")
        moods = []
    size = reader.spot(got.get("size"), "size")
    frames = reader.number(got.get("frames", 1), "frames", 1, 60, whole=True)
    if "seconds" in got:
        reader.number(got["seconds"], "seconds", 0.1, 60)
    if "foot" in got:
        reader.spot(got["foot"], "foot", size)
    if "art" in got:
        reader.art(got["art"], "art", (size[0] * frames * len(moods) * density, size[1] * density) if size and frames and moods else None)
    return reader.found, {"spec": data}, reader.used
