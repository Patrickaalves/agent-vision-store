"""Testes das labels de PR. Nada aqui fala com o GitHub."""
import sys
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "scripts"))
from pr_labels import area, changes, complete, kind, labels  # noqa: E402


class Labels(unittest.TestCase):
    def test_cada_caminho_tem_a_sua_area(self):
        for path, name in {
            "packages/git-plugin/README.md": "packages", "vitrine/home.yaml": "packages", "fontes/espaco.mjs": "packages", "revoked.json": "packages",
            "docs/formato.md": "docs", "README.md": "docs", "scripts/store.py": "tooling", "tests/test_store.py": "tooling",
            ".github/workflows/store.yml": "tooling",
        }.items():
            self.assertEqual(area(path), name, path)

    def test_o_tamanho_muda_logo_depois_do_limite(self):
        for lines, size in {100: "S", 101: "M", 500: "M", 501: "L", 1500: "L", 1501: "XL"}.items():
            self.assertEqual(labels([("docs/a.md", lines)])[0], f"size: {size}")

    def test_entram_a_maior_area_e_as_que_tem_dez_por_cento(self):
        self.assertEqual(labels([("packages/x/a.ts", 90), ("docs/a.md", 10)]), ["size: S", "area: packages", "area: docs"])
        self.assertEqual(labels([("packages/x/a.ts", 91), ("docs/a.md", 9)]), ["size: S", "area: packages"])

    def test_arquivo_gerado_so_conta_quando_esta_sozinho(self):
        self.assertEqual(labels([("catalog.lock.json", 9000), ("docs/a.md", 3)]), ["size: S", "area: docs"])
        self.assertEqual(labels([("catalog.lock.json", 200)]), ["size: M", "area: packages"])

    def test_sem_linhas_a_area_sai_dos_arquivos(self):
        self.assertEqual(labels([("packages/x/a.ts", 0), ("packages/x/a.tsx", 0), ("docs/a.md", 0)]), ["size: S", "area: packages", "area: docs"])
        self.assertEqual(labels([]), [])

    def test_troca_so_as_labels_daqui(self):
        add, remove = changes(["bug", "size: S", "area: docs", "breaking change"], ["size: M", "area: docs"])
        self.assertEqual((add, remove), (["size: M"], ["size: S", "breaking change"]))

    def test_o_check_pede_um_tamanho_um_tipo_e_uma_area(self):
        self.assertTrue(complete(["bug", "size: S", "area: docs", "area: packages", "type: fix"]))
        for current in ([], ["size: S", "area: docs"], ["area: docs", "type: fix"], ["size: S", "size: M", "area: docs", "type: fix"]):
            self.assertFalse(complete(current), current)

    def test_o_tipo_sai_do_titulo(self):
        for title, expected in {
            "feat: a": ["type: feature"], "fix(app): a": ["type: fix"], "perf: a": ["type: performance"], "docs: a": ["type: docs"],
            "chore(deps): a": ["type: maintenance"], "refactor!: a": ["type: maintenance", "breaking change"],
            "feat(plugins)!: a": ["type: feature", "breaking change"], 'Revert "feat: a"': ["type: maintenance"],
            "arruma o PR": [], "Feat: a": [], "feat:": [], "feature: a": [],
        }.items():
            self.assertEqual(kind(title), expected, title)


if __name__ == "__main__":
    unittest.main()
