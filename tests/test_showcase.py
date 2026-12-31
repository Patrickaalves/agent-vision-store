import copy
import json
from pathlib import Path
import struct
import sys
import unittest

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "scripts"))
sys.path.insert(0, str(ROOT / "tests"))
import showcase  # noqa: E402
import store  # noqa: E402
from test_store import Base  # noqa: E402


def webp(width=1200, height=640, extra=0):
    """Um WebP sem perda só com o cabeçalho, que é o que a conferência lê."""
    body = b"\x2f" + struct.pack("<I", (width - 1) | (height - 1) << 14) + b"\0" * (12 + extra)
    chunk = b"VP8L" + struct.pack("<I", len(body)) + body
    return b"RIFF" + struct.pack("<I", 4 + len(chunk)) + b"WEBP" + chunk


def both(text):
    return {"pt": text, "en": text}


PAGE = {
    "about": both("Para que serve"),
    "uses": [both("Um uso")],
    "example": {"ask": both("Faz o commit."), "answer": both("fix: limita o cupom\n\nMotivo.")},
    "cover": {"kind": "image", "file": "cover", "alt": both("A tela")},
    "changes": [{"version": "1.1.0", "date": "2026-12-31", "notes": [both("Mudou.")]}, {"version": "1.0.0", "date": "2026-12-30", "notes": [both("Nasceu.")]}],
}
FILES = {"cover-light.webp": webp(), "cover-dark.webp": webp(extra=2)}


class Page(unittest.TestCase):
    def read(self, change=lambda page: None, files=FILES):
        page = copy.deepcopy(PAGE)
        change(page)
        return showcase.page(page, files, "1.1.0")

    def test_a_imagem_vai_para_o_indice_pelo_resumo(self):
        found, page, media = self.read()
        self.assertEqual(found, [])
        shot = page["cover"]["image"]
        self.assertEqual({media[shot[mode]["sha256"]] for mode in ("light", "dark")}, set(FILES.values()))
        self.assertEqual(shot["dark"]["size"], len(FILES["cover-dark.webp"]))

    def test_recusa_dizendo_o_que_mudar(self):
        cases = {
            "`about`": lambda page: page.update(about={"pt": "Só português"}),
            "até 600": lambda page: page.update(about=both("a" * 601)),
            "`uses`": lambda page: page.update(uses=[both("invis\u200bível")]),
            "conte primeiro o que mudou na 1.1.0": lambda page: page["changes"].pop(0),
            "da versão mais nova para a mais antiga": lambda page: page["changes"][1].update(version="1.2.0"),
            "`date` como": lambda page: page["changes"][0].update(date="31/12/2026"),
            "`kind` é um destes": lambda page: page.update(cover={"kind": "video"}),
            "os campos são steps": lambda page: page.update(cover={"kind": "flow"}),
            "os campos são `about`": lambda page: page.update(html="<b>"),
        }
        for message, change in cases.items():
            with self.subTest(message):
                self.assertIn(message, "\n".join(self.read(change)[0]))

    def test_a_imagem_vem_em_par_e_cabe_na_tela(self):
        cases = {
            "falta `cover-dark.webp`": {"cover-light.webp": webp()},
            "não é um WebP": {**FILES, "cover-dark.webp": b"\x89PNG\r\n\x1a\n"},
            "o mesmo tamanho": {**FILES, "cover-dark.webp": webp(1200, 700)},
            "300 px de largura": {name: webp(300, 160) for name in FILES},
            "passa de 200 KiB": {**FILES, "cover-dark.webp": webp(extra=201 * 1024)},
            "a página não usa": {**FILES, "sobra.webp": webp()},
        }
        for message, files in cases.items():
            with self.subTest(message):
                self.assertIn(message, "\n".join(self.read(files=files)[0]))


class Home(unittest.TestCase):
    looks = {"git-plugin": False, "adr-kit": False, "snow-theme": True, "space-skin": True}

    def test_a_colecao_so_junta_o_que_se_pergunta_do_mesmo_jeito(self):
        entry = lambda *ids: [{"id": one, "why": both("Combina.")} for one in ids]  # noqa: E731
        about = {"id": "kit", "name": both("Kit"), "summary": both("Resumo"), "about": both("Texto")}
        featured = [{"id": one} for one in ("git-plugin", "adr-kit", "space-skin")]
        read = lambda *ids, featured=featured: "\n".join(showcase.home({"featured": featured, "collections": [{**about, "packages": entry(*ids)}]}, self.looks)[0])  # noqa: E731
        self.assertEqual(read("git-plugin", "adr-kit"), "")
        self.assertEqual(read("snow-theme", "space-skin"), "")
        self.assertIn("não vai na mesma coleção", read("git-plugin", "snow-theme"))
        self.assertIn("não está na loja: sumiu", read("git-plugin", "sumiu"))
        self.assertIn("de 2 a 12", read("git-plugin"))
        self.assertIn("são três", read("git-plugin", "adr-kit", featured=featured[:1]))


class Real(Base):
    def test_a_vitrine_de_verdade_passa_inteira(self):
        packages = store.scan(ROOT)
        pages, collections, featured, media = store.read_showcase(ROOT, packages)
        self.assertEqual(set(pages), set(packages))
        self.assertTrue(collections and featured and media)

    def test_todo_pacote_tem_pagina_e_toda_pagina_tem_pacote(self):
        page = self.root / "vitrine" / "snow-theme"
        page.rename(page.with_name("sumiu"))
        code, error = self.run_store("check")
        self.assertEqual(code, 1)
        self.assertIn("snow-theme: falta a página dele", error)
        self.assertIn("vitrine/sumiu: não é de nenhum pacote", error)

    def test_mudar_a_vitrine_nao_pede_versao_nova(self):
        page = self.root / "vitrine" / "snow-theme" / "page.yaml"
        page.write_text(page.read_text(encoding="utf-8").replace("terra da neve", "terra gelada"), encoding="utf-8")
        self.assertEqual(self.run_store("check")[0], 0)
        self.commit("texto")
        out = self.root / "dist"
        self.assertEqual(self.run_store("build", str(out))[0], 0)
        index = json.loads((out / "index.json").read_text(encoding="utf-8"))
        snow = next(package for package in index["packages"] if package["id"] == "snow-theme")
        self.assertIn("terra gelada", snow["page"]["about"]["pt"])
        self.assertEqual((index["collections"], index["featured"]), ([], []))


if __name__ == "__main__":
    unittest.main()
