"""A documentação do repositório acompanha o que ele tem. Endereço de fora não é aberto: um site fora do ar não pode travar a loja."""
import re
import sys
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "scripts"))
import plugin  # noqa: E402

PAGES = [ROOT / "README.md", ROOT / "AGENTS.md", *sorted((ROOT / "docs").glob("*.md"))]
LINK = re.compile(r"\]\(([^)\s]+)\)")
FENCE = re.compile(r"^```.*?^```", re.MULTILINE | re.DOTALL)


def read(name):
    return (ROOT / name).read_text("utf-8")


def anchors(path):
    """Os títulos de uma página, como o GitHub os põe no endereço."""
    titles = re.findall(r"^#+ (.+)$", FENCE.sub("", path.read_text("utf-8")), re.MULTILINE)
    return {re.sub(r"[^\w\- ]", "", title.strip().lower()).replace(" ", "-") for title in titles}


class Docs(unittest.TestCase):
    def test_o_readme_lista_todo_pacote(self):
        listed = set(re.findall(r"^\| \[[^]]+\]\(packages/([^)]+)\) \|", read("README.md"), re.MULTILINE))
        there = {path.name for path in (ROOT / "packages").iterdir() if path.is_dir()}
        self.assertEqual(there - listed, set(), "ponha o pacote na tabela de `O que já tem`, no README.md")
        self.assertEqual(listed - there, set(), "o README.md lista um pacote que não existe mais")

    def test_todo_link_abre(self):
        for page in PAGES:
            for link in LINK.findall(FENCE.sub("", page.read_text("utf-8"))):
                if re.match(r"[a-z]+:", link):
                    continue
                name, _, anchor = link.partition("#")
                target = page.parent / name if name else page
                with self.subTest(page=page.name, link=link):
                    self.assertTrue(target.exists(), "o arquivo não existe")
                    if anchor:
                        self.assertIn(anchor, anchors(target), "a página não tem esse título")

    def test_o_agents_cita_todo_script(self):
        cited = set(re.findall(r"scripts/(\w+\.py)", read("AGENTS.md")))
        there = {path.name for path in (ROOT / "scripts").glob("*.py")}
        self.assertEqual(there - cited, set(), "ponha o script no Mapa do AGENTS.md")
        self.assertEqual(cited - there, set(), "o AGENTS.md cita um script que não existe mais")

    def test_o_formato_lista_todo_lugar_com_a_versao_certa(self):
        _, found, rest = read("docs/formato.md").partition("### Onde um plugin aparece")
        self.assertTrue(found, "a seção mudou de nome: ajuste este teste")
        rows = re.findall(r"^\| (`.+`) \| `([\d.]+)` \|$", re.split(r"^#", rest, maxsplit=1, flags=re.MULTILINE)[0], re.MULTILINE)
        listed = {place: version for places, version in rows for place in re.findall(r"`(\w+)`", places)}
        self.assertEqual(listed, plugin.LOCATIONS, "a tabela do docs/formato.md e o LOCATIONS de scripts/plugin.py precisam ser iguais")


if __name__ == "__main__":
    unittest.main()
