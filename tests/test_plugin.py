import shutil
import sys
import tempfile
import tomllib
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "scripts"))
import plugin  # noqa: E402
import store  # noqa: E402

MANIFEST = """
id = "notas"
name = "Notas"
version = "1.0.0"
api = 1
command = ["/usr/bin/node", "../main.ts"]

[contributes]
tools = true
settings = "settings.schema.json"
actions = [
  { id = "a", label = "Paleta", location = "palette" },
  { id = "b", label = "Minhas notas", location = "screen", icon = "notebook" },
]

[permissions]
network = false
scopes = ["tasks:read", "events:read", "tasks:read"]
"""


def files(manifest=MANIFEST, **more):
    return {"plugin.toml": manifest.encode(), "main.ts": b"", "settings.schema.json": b"{}", **more}


class Plugin(unittest.TestCase):
    def test_o_indice_diz_o_que_ele_pede_e_o_que_acrescenta(self):
        found, extra = plugin.plugin(files(), "notas", "1.0.0", "0.41.0")
        self.assertEqual(found, [])
        self.assertEqual(extra["asks"], {"network": False, "scopes": ["events:read", "tasks:read"], "max_autonomy": None, "command": ["/usr/bin/node", "../main.ts"]})
        self.assertEqual(extra["offers"], {"tools": True, "events": False, "screens": ["Minhas notas"], "places": ["palette"], "icon": "notebook"})

    def test_o_lugar_novo_pede_o_app_que_o_conhece(self):
        """Um app mais antigo recusa o `plugin.toml` inteiro: sem o `min_app` certo, a loja oferece o que não instala."""
        manifest = MANIFEST.replace('location = "palette"', 'location = "chat_banner"')
        self.assertIn("chat_banner só existe a partir do agent-vision 0.42.0: suba o `min_app`", "\n".join(plugin.plugin(files(manifest), "notas", "1.0.0", "0.41.9")[0]))
        found, extra = plugin.plugin(files(manifest), "notas", "1.0.0", "0.42.0")
        self.assertEqual((found, extra["offers"]["places"]), ([], ["chat_banner"]))
        for wrong in ('location = "tela"', 'icon = "bell"'):
            other = MANIFEST.replace('location = "palette"', wrong)
            self.assertIn("que o app não conhece", "\n".join(plugin.plugin(files(other), "notas", "1.0.0", "0.42.0")[0]))

    def test_segredo_site_e_fala_pedem_o_app_que_os_conhece(self):
        secret = '\n[[secrets]]\nname = "CHAVE"\nlabel = "Chave"\n'
        speech = '\n[provides]\nlabel = "Fala"\ncapabilities = ["speech"]\n[provides.speech]\nmodels = [{ id = "a", label = "A" }]\n'
        for more, name in ((secret, "secrets"), ('\n[[http]]\nhost = "api.exemplo.com"\n', "http"), (speech, "speech")):
            with self.subTest(name):
                self.assertIn(f"{name} só existe a partir do agent-vision 0.45.1", "\n".join(plugin.plugin(files(MANIFEST + more), "notas", "1.0.0", "0.45.0")[0]))
                self.assertEqual(plugin.plugin(files(MANIFEST + more), "notas", "1.0.0", "0.45.1")[0], [])

    def test_o_programa_do_pacote_vem_para_os_dois_sistemas(self):
        manifest = MANIFEST.replace('["/usr/bin/node", "../main.ts"]', '["bin/notas"]')
        linux = b"\x7fELF\x02".ljust(18, b"\0") + b"\x3e\0"
        windows = b"MZ".ljust(0x3C, b"\0") + b"\x40\0\0\0PE\0\0\x64\x86"

        def problems(min_app="0.45.0", **programs):
            return "\n".join(plugin.plugin(files(manifest, **programs), "notas", "1.0.0", min_app)[0])

        both = {"bin/notas": linux, "bin/notas.exe": windows}
        self.assertEqual(problems(**both), "")
        self.assertIn("a partir do agent-vision 0.45.0", problems("0.44.9", **both))
        self.assertIn("falta `bin/notas.exe`", problems(**{"bin/notas": linux}))
        self.assertIn("`bin/notas` não é um programa de Linux", problems(**{**both, "bin/notas": windows}))
        self.assertIn("`bin/notas.exe` não é um programa de Windows", problems(**{**both, "bin/notas.exe": b"#!/bin/sh"}))

    def test_recusa_dizendo_o_que_mudar(self):
        cases = {
            "`id` precisa ser": MANIFEST.replace('id = "notas"', 'id = "outra"'),
            "`version` precisa ser": MANIFEST.replace("1.0.0", "1.0.1"),
            "`api` precisa ser": MANIFEST.replace("api = 1", "api = 9"),
            "interpretador de": MANIFEST.replace("/usr/bin/node", "/opt/node"),
            "não sabe mostrar: camera": MANIFEST + "camera = true\n",
            "`settings` aponta": MANIFEST.replace("settings.schema.json", "outro.json"),
            "lista como `tasks:read`": MANIFEST.replace("tasks:read", "tudo"),
            "plugin.toml:": "id = ",
        }
        for message, manifest in cases.items():
            with self.subTest(message):
                self.assertIn(message, "\n".join(plugin.plugin(files(manifest), "notas", "1.0.0", "0.41.0")[0]))
        without = files()
        del without["main.ts"]
        self.assertIn("arquivo que não está no pacote: ../main.ts", plugin.plugin(without, "notas", "1.0.0", "0.41.0")[0][0])
        self.assertIn("falta o `plugin.toml`", plugin.plugin({}, "notas", "1.0.0", "0.41.0")[0][0])
        self.assertIn("`data/`", "\n".join(plugin.plugin(files(**{"data/x.db": b""}), "notas", "1.0.0", "0.41.0")[0]))


class Pacotes(unittest.TestCase):
    """Os plugins de verdade do repositório."""

    def test_o_item_do_indice_vem_do_manifesto(self):
        packages = store.scan(ROOT)
        for name in ("todo-plugin", "excalidraw-plugin", "explorer-plugin", "git-plugin", "search-plugin"):
            with self.subTest(name):
                manifest, items, _, _ = packages[name]
                source = tomllib.loads((ROOT / "packages" / name / "plugin" / "plugin.toml").read_text(encoding="utf-8"))
                self.assertEqual([item["type"] for item in items], ["plugin"])
                self.assertEqual((items[0]["id"], manifest["version"], items[0]["asks"]["command"]), (source["id"], source["version"], source["command"]))

    def test_um_plugin_vem_sozinho(self):
        with tempfile.TemporaryDirectory() as root:
            folder = Path(root) / "todo-plugin"
            shutil.copytree(ROOT / "packages" / "todo-plugin", folder)
            shutil.copy(ROOT / "packages" / "snow-theme" / "theme.json", folder)
            text = (folder / "package.yaml").read_text(encoding="utf-8")
            (folder / "package.yaml").write_text(text + "  - { type: theme, id: snow, path: theme.json, name: { pt: Neve, en: Snow } }\n", encoding="utf-8")
            with self.assertRaisesRegex(store.StoreError, "um plugin vem sozinho no pacote"):
                store.load(folder)


if __name__ == "__main__":
    unittest.main()
