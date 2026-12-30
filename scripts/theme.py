"""As regras de um tema: quais cores ele traz, o formato delas e o contraste mínimo.

As contas são as de `app/src/lib/theme-contrast.test.ts`, do agent-vision, para um tema aceito aqui também servir lá.
"""
import json
import math
from pathlib import Path
import re

MODES = ("claro", "escuro")
COLORS = ("background", "foreground", "muted", "muted-foreground", "border", "input", "surface", "primary", "primary-foreground", "ring")
# Só números: uma cor nunca vira outra coisa quando o app a escreve no CSS.
COLOR = re.compile(r"oklch\((\d(?:\.\d{1,4})?) (\d(?:\.\d{1,4})?) (\d{1,3}(?:\.\d{1,2})?)\)")
FACES = ("background", "surface", "muted")
TEXTS = ("foreground", "muted-foreground", "primary")
# As cores de estado e de marca são do app, e o tema não as troca. Nos temas do app elas nunca ficam abaixo de 3:1.
APP_COLORS = Path(__file__).resolve().parents[1] / "rules" / "app-colors.json"


def parse(color):
    """`oklch(L C H)` como três números, ou `None` se o formato ou a faixa não servem."""
    match = COLOR.fullmatch(color) if isinstance(color, str) else None
    if not match:
        return None
    light, chroma, hue = map(float, match.groups())
    return (light, chroma, hue) if light <= 1 and chroma <= 0.4 and hue <= 360 else None


def luminance(color):
    light, chroma, hue = color
    a, b = chroma * math.cos(math.radians(hue)), chroma * math.sin(math.radians(hue))
    long = (light + 0.3963377774 * a + 0.2158037573 * b) ** 3
    medium = (light - 0.1055613458 * a - 0.0638541728 * b) ** 3
    short = (light - 0.0894841775 * a - 1.291485548 * b) ** 3
    red = 4.0767416621 * long - 3.3077115913 * medium + 0.2309699292 * short
    green = -1.2684380046 * long + 2.6097574011 * medium - 0.3413193965 * short
    blue = -0.0041960863 * long - 0.7034186147 * medium + 1.707614701 * short
    return sum(weight * min(1, max(0, value)) for weight, value in ((0.2126, red), (0.7152, green), (0.0722, blue)))


def contrast(one, other):
    """Contraste WCAG entre duas cores já lidas, de 1 a 21."""
    low, high = sorted((luminance(one), luminance(other)))
    return (high + 0.05) / (low + 0.05)


def tint(primary, base, share, boost, cap):
    """O tom do destaque sobre um fundo, como em `styles/accent.css`: a base entra sem croma, e o croma tem teto."""
    light = primary[0] * share + base[0] * (1 - share)
    return (light, min(primary[1] * share * boost, cap), primary[2])


def problems(theme):
    """O que impede o tema de entrar no catálogo; vazio quando está tudo certo."""
    if not isinstance(theme, dict) or set(theme) != {"colors"} or not isinstance(theme["colors"], dict):
        return ["o arquivo do tema tem só o campo `colors`"]
    colors = theme["colors"]
    found = [f"falta a cor `{name}`" for name in COLORS if name not in colors]
    found += [f"cor desconhecida `{name}`" for name in colors if name not in COLORS]
    read = {}
    for name in COLORS:
        pair = colors.get(name)
        if pair is None:
            continue
        values = [parse(color) for color in pair] if isinstance(pair, list) and len(pair) == 2 else [None]
        if None in values:
            found.append(f"`{name}` precisa de duas cores `oklch(L C H)`, a do modo claro e a do escuro")
        read[name] = values
    if found:
        return found
    app = json.loads(APP_COLORS.read_text(encoding="utf-8"))["colors"]
    for mode, label in enumerate(MODES):
        color = {name: values[mode] for name, values in read.items()}
        pairs = [(text, color[text], face, color[face], 4.5) for text in TEXTS for face in FACES]
        pairs.append(("primary-foreground", color["primary-foreground"], "primary", color["primary"], 4.5))
        pairs += [(name, color[name], face, color[face], 3) for name in ("input", "ring") for face in FACES]
        pairs += [(f"{name} (do app)", parse(values[mode]), face, color[face], 3) for name, values in app.items() for face in FACES]
        for face in ("background", "surface"):
            for share, boost, cap in ((0.05, 1.3, 0.045), (0.1, 1.5, 0.07)):
                fill = tint(color["primary"], color[face], share, boost, cap)
                pairs += [(text, color[text], f"{face} com {share:.0%} de destaque", fill, 4.5) for text in ("foreground", "muted-foreground")]
        for text, one, face, other, least in pairs:
            ratio = contrast(one, other)
            if ratio < least:
                found.append(f"modo {label}: `{text}` sobre `{face}` tem contraste {ratio:.2f}, e o mínimo é {least}")
    return found
