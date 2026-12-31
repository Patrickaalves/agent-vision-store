"""Testes das labels de PR. Nada aqui fala com o GitHub."""
import sys
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "scripts"))
from pr_labels import area, changes, complete, labels  # noqa: E402


class Labels(unittest.TestCase):
    def test_cada_caminho_tem_a_sua_area(self):
        for path, name in {
            "packages/git-plugin/README.md": "pacotes", "vitrine/home.yaml": "pacotes", "fontes/espaco.mjs": "pacotes", "revoked.json": "pacotes",
            "docs/formato.md": "docs", "README.md": "docs", "scripts/store.py": "ferramentas", "tests/test_store.py": "ferramentas",
            ".github/workflows/store.yml": "ferramentas",
        }.items():
            self.assertEqual(area(path), name, path)

    def test_o_tamanho_muda_logo_depois_do_limite(self):
        for lines, size in {100: "P", 101: "M", 500: "M", 501: "G", 1500: "G", 1501: "GG"}.items():
            self.assertEqual(labels([("docs/a.md", lines)])[0], f"tamanho: {size}")

    def test_entram_a_maior_area_e_as_que_tem_dez_por_cento(self):
        self.assertEqual(labels([("packages/x/a.ts", 90), ("docs/a.md", 10)]), ["tamanho: P", "área: pacotes", "área: docs"])
        self.assertEqual(labels([("packages/x/a.ts", 91), ("docs/a.md", 9)]), ["tamanho: P", "área: pacotes"])

    def test_arquivo_gerado_so_conta_quando_esta_sozinho(self):
        self.assertEqual(labels([("catalog.lock.json", 9000), ("docs/a.md", 3)]), ["tamanho: P", "área: docs"])
        self.assertEqual(labels([("catalog.lock.json", 200)]), ["tamanho: M", "área: pacotes"])

    def test_sem_linhas_a_area_sai_dos_arquivos(self):
        self.assertEqual(labels([("packages/x/a.ts", 0), ("packages/x/a.tsx", 0), ("docs/a.md", 0)]), ["tamanho: P", "área: pacotes", "área: docs"])
        self.assertEqual(labels([]), [])

    def test_troca_so_as_labels_daqui(self):
        add, remove = changes(["bug", "tamanho: P", "área: docs"], ["tamanho: M", "área: docs"])
        self.assertEqual((add, remove), (["tamanho: M"], ["tamanho: P"]))

    def test_o_check_pede_um_tamanho_e_uma_area(self):
        self.assertTrue(complete(["bug", "tamanho: P", "área: docs", "área: pacotes"]))
        for current in ([], ["tamanho: P"], ["área: docs"], ["tamanho: P", "tamanho: M", "área: docs"]):
            self.assertFalse(complete(current), current)


if __name__ == "__main__":
    unittest.main()
