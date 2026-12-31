import re
import sys
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "scripts"))
import plugin  # noqa: E402
import skill  # noqa: E402

FOLDER = ROOT / ".agents/skills/plugin-da-loja"

EXTENSIONS = """
## Ações
| `project` | menu |
## Telas
Os ícones aceitos são `puzzle` (padrão). `badge` conta.
### Blocos interativos
{"type":"table"}
| `tabs` | abas |
### Interfaces `ui://`
Componentes da versão 1: `button` e `date-picker`. As partes
"""
PLUGINS = """
### Escopos
| `tasks:read` | Ler. |
### Esquema das configurações
"""


def read(folder):
    return {path.relative_to(folder).as_posix(): path.read_text("utf-8") for path in folder.rglob("*") if path.is_file()}


class Skill(unittest.TestCase):
    def test_o_claude_code_le_a_mesma_pasta(self):
        link = ROOT / ".claude/skills/plugin-da-loja"
        self.assertTrue(link.is_symlink(), "o Claude Code só lê .claude/skills: ali vai um link, e não uma cópia")
        self.assertEqual(link.resolve(), FOLDER)

    def test_cita_todo_lugar_que_a_conferencia_aceita(self):
        cited = set(skill.NAME.findall(skill.PIECES.read_text("utf-8")))
        self.assertEqual(set(plugin.LOCATIONS) - cited, set())
        self.assertIn(f"{len(plugin.LOCATIONS)} lugares", read(FOLDER)["SKILL.md"])

    def test_os_caminhos_citados_existem(self):
        for name, text in read(FOLDER).items():
            for path in re.findall(r"`((?:packages|fontes|scripts|docs)/[\w./-]+)`", text):
                # `docs/` sozinho, na lista de páginas, é a pasta do agent-vision.
                if "notas" not in path and path != "docs/":
                    self.assertTrue((ROOT / path).exists(), f"{name}: {path}")

    def test_avisa_do_que_o_app_tem_e_a_skill_nao_cita(self):
        pieces = "`project` `puzzle` `table` `tabs` `button` `tasks:read`"
        self.assertEqual(skill.missing(pieces, EXTENSIONS, PLUGINS), ["componente `date-picker`"])

    def test_documentacao_com_outra_forma_nao_passa_em_silencio(self):
        with self.assertRaises(ValueError):
            skill.missing("", "", PLUGINS)


if __name__ == "__main__":
    unittest.main()
