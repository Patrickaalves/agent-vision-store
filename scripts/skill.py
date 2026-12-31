#!/usr/bin/env python3
"""Confere se a skill `plugin-da-loja` cita tudo o que o agent-vision oferece a um plugin.

    python3 scripts/skill.py <extensoes.md> <plugins.md>

Os dois arquivos são os de `docs/referencia` do agent-vision. Só avisa: uma peça nova no app não pode travar a loja.
"""
import re
import sys
from pathlib import Path

PIECES = Path(__file__).resolve().parents[1] / ".claude/skills/plugin-da-loja/references/pecas.md"
NAME = re.compile(r"`([a-z][a-z_:-]*)`")


def between(text, start, end):
    """O trecho entre dois marcos. Sem um deles, a página mudou de forma, e a conferência não pode passar em silêncio."""
    head, found, rest = text.partition(start)
    body, closed, _ = rest.partition(end)
    if not found or not closed:
        raise ValueError(f"não achei `{start.strip()}` na documentação do agent-vision: ajuste scripts/skill.py")
    return body


def rows(text):
    return re.findall(r"^\| `([a-z_:]+)` \|", text, re.MULTILINE)


def offered(extensions, plugins):
    """O que a documentação do app lista, por assunto."""
    blocks = between(extensions, "### Blocos interativos", "### Interfaces `ui://`")
    return {
        "lugar": rows(between(extensions, "## Ações", "## Telas")),
        "ícone": NAME.findall(between(extensions, "Os ícones aceitos são", ". `badge`")),
        "bloco": sorted({*rows(blocks), *re.findall(r'"type":"([a-z_]+)"', extensions)}),
        "componente": NAME.findall(between(extensions, "Componentes da versão 1:", "As partes")),
        "escopo": rows(between(plugins, "### Escopos", "### Esquema das configurações")),
    }


def missing(pieces, extensions, plugins):
    cited = set(NAME.findall(pieces))
    return [f"{kind} `{name}`" for kind, names in offered(extensions, plugins).items() for name in names if name not in cited]


def main(extensions, plugins):
    try:
        found = missing(PIECES.read_text("utf-8"), Path(extensions).read_text("utf-8"), Path(plugins).read_text("utf-8"))
    except ValueError as error:
        found = [str(error)]
    else:
        found = [f"o agent-vision tem algo que a skill dos plugins não cita: {', '.join(found)}"] if found else []
    for message in found:
        print(f"::warning file={PIECES.relative_to(PIECES.parents[4])}::{message}")


if __name__ == "__main__":
    main(*sys.argv[1:])
