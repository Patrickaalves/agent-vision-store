import json
from pathlib import Path
import struct
import sys
import unittest

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "scripts"))
import art  # noqa: E402

SKIN = ROOT / "packages" / "space-skin" / "skin"


def images(folder):
    return {path.name: path.read_bytes() for path in folder.iterdir() if path.suffix in (".svg", ".png")}


def svg(body="", box="0 0 10 10", attrs=""):
    return f'<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="{box}" {attrs}>{body}</svg>'.encode()


def png(width, height):
    return b"\x89PNG\r\n\x1a\n" + struct.pack(">I", 13) + b"IHDR" + struct.pack(">II", width, height)


class Svg(unittest.TestCase):
    def test_so_desenho_passa(self):
        self.assertEqual(art.svg_problems(svg('<g fill="url(#a)"><path d="M0 0"/></g><use href="#x"/>')), ([], (10, 10)))
        for body, reason in (
            ("<script>1</script>", "`script`"),
            ("<foreignObject/>", "`foreignObject`"),
            ('<animate attributeName="x"/>', "`animate`"),
            ("<image href='data:image/png;base64,AA'/>", "`image`"),
            ('<path onclick="1"/>', "`onclick`"),
            ('<path style="fill:red"/>', "`style`"),
            ('<path fill="url(https://x.test/a)"/>', "`fill`"),
            ('<use xlink:href="https://x.test/a#b"/>', "`href`"),
        ):
            with self.subTest(body):
                self.assertTrue(any(reason in problem for problem in art.svg_problems(svg(body))[0]))

    def test_entidade_e_folha_de_estilo_sao_recusadas_antes_de_abrir(self):
        for head in (b'<!DOCTYPE svg [<!ENTITY a "b">]>', b'<?xml-stylesheet href="x"?>'):
            self.assertIn("DOCTYPE", art.svg_problems(head + svg())[0][0])

    def test_a_medida_sai_do_viewbox(self):
        self.assertIsNone(art.svg_problems(svg(box="-1 0 10 10"))[1])


class Icon(unittest.TestCase):
    def test_o_icone_e_uma_imagem_quadrada(self):
        for name, data in (("a.svg", svg()), ("a.png", png(256, 256))):
            self.assertEqual(art.icon(name, data), [])
        for name, data, reason in (
            ("a.svg", svg(box="0 0 10 12"), "quadrado"),
            ("a.svg", svg("<script/>"), "`script`"),
            ("a.png", png(64, 64), "de 128 a 1024"),
            ("a.png", b"GIF89a", ".svg ou um .png"),
            ("a.png", png(256, 256) + bytes(art.MAX_ICON), "256 KiB"),
        ):
            with self.subTest(reason):
                self.assertTrue(any(reason in problem for problem in art.icon(name, data)))


class Skin(unittest.TestCase):
    def setUp(self):
        self.spec = json.loads((SKIN / "skin.json").read_text())
        self.images = images(SKIN)

    def refused(self, reason):
        found, _, _ = art.skin(self.spec, self.images)
        self.assertTrue(any(reason in problem for problem in found), found)

    def test_o_espaco_passa_e_usa_todas_as_imagens(self):
        found, extra, used = art.skin(self.spec, self.images)
        self.assertEqual((found, used), ([], set(self.images)))
        self.assertEqual(extra, {"spec": self.spec})

    def test_medida_diferente_da_imagem(self):
        self.spec["home"]["size"] = [421, 330]
        self.refused("home.svg` mede 420x330, e o manifesto pede 421x330")

    def test_quadros_contam_na_largura(self):
        self.spec["pieces"]["mill"]["frames"] = 4
        self.refused("mill.svg` mede 736x118")

    def test_lugar_fora_do_desenho(self):
        self.spec["terrains"][0]["spots"][0] = [900, 10]
        self.refused("terrains[0].spots[0]: [900, 10] cai fora do desenho")

    def test_terrenos_fora_de_ordem(self):
        self.spec["terrains"].reverse()
        self.refused("do menor para o maior")

    def test_imagem_que_falta_campo_estranho_cor_e_filtro(self):
        self.spec["home"]["art"] = "../home.svg"
        self.refused("home.art: a imagem `../home.svg`")
        self.spec["css"] = "x"
        self.refused("campo desconhecido `css`")
        self.spec["sea"] = ["red", "#000"]
        self.refused("sea: esperadas duas cores")
        self.spec["night"] = "url(#x)"
        self.refused("night: só brightness")

    def test_sem_base_precisa_trazer_tudo(self):
        del self.spec["base"]
        self.refused("pieces: falta `flag`")
        self.spec["base"] = "outro"
        self.refused("base: um destes: island, pixel")

    def test_quem_so_troca_uma_peca_empresta_o_resto(self):
        found, _, used = art.skin({"base": "island", "pieces": {"house": {"art": "a.png", "size": [20, 10]}}}, {"a.png": png(20, 10)})
        self.assertEqual((found, used), ([], {"a.png"}))


class Mascot(unittest.TestCase):
    def test_os_mascotes_da_loja_passam(self):
        for name in ("axolotl", "black-cat", "tuxedo-cat"):
            with self.subTest(name):
                folder = ROOT / "packages" / f"{name}-mascot"
                spec = json.loads((folder / "mascot.json").read_text())
                self.assertEqual(art.mascot(spec, images(folder))[0], [])

    def test_a_folha_tem_a_largura_dos_gestos(self):
        spec = {"art": "a.png", "size": [10, 8], "frames": 2, "density": 3, "moods": ["resting", "working"]}
        self.assertEqual(art.mascot(spec, {"a.png": png(120, 24)})[0], [])
        self.assertIn("mede 60x24, e o manifesto pede 120x24", art.mascot(spec, {"a.png": png(60, 24)})[0][0])
        for moods in (["working"], ["resting", "resting"], ["resting", "dancing"], "resting"):
            self.assertTrue(any("moods" in problem for problem in art.mascot({**spec, "moods": moods}, {"a.png": png(120, 24)})[0]))


if __name__ == "__main__":
    unittest.main()
