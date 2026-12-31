import json
from pathlib import Path
import shutil
import sys

sys.path.insert(0, str(Path(__file__).resolve().parent))
from test_store import ROOT, Base  # noqa: E402

sys.path.insert(0, str(ROOT / "scripts"))
import store  # noqa: E402


class Library(Base):
    """Servidor MCP, skill, preset e workflow. A base já copia os pacotes de verdade."""

    def pick(self, name):
        self.package = self.root / "packages" / name

    def server(self, change=lambda spec: None):
        """Um servidor que roda na máquina, no lugar do que o pacote traz."""
        self.pick("context7-mcp")
        path = self.package / "server.json"
        spec = {
            "transport": {"kind": "stdio", "command": ["npx", "-y", "@exemplo/servidor@1.2.3"], "env": {"LOG_LEVEL": "warn"}},
            "credential": {"var": "EXEMPLO_TOKEN", "target": {"to": "env", "var": "EXEMPLO_TOKEN"}},
        }
        change(spec)
        path.write_text(json.dumps(spec), encoding="utf-8")

    def test_o_indice_leva_o_servidor_inteiro_e_o_nome_dos_arquivos(self):
        self.server()
        self.change("package.yaml", "    path: server.json\n", "    path: server.json\n    needs: { pt: Node.js, en: Node.js }\n")
        packages = store.scan(self.root)
        _, [server], _, _ = packages["context7-mcp"]
        self.assertEqual(server["server"]["transport"]["command"], ["npx", "-y", "@exemplo/servidor@1.2.3"])
        self.assertEqual(server["needs"]["pt"], "Node.js")
        self.assertEqual(packages["deepwiki-mcp"][1][0]["server"], {"transport": {"kind": "http", "url": "https://mcp.deepwiki.com/mcp"}})
        _, [skill, preset], _, _ = packages["adr-kit"]
        self.assertEqual((skill["path"], skill["files"]), ("write-adr", ["SKILL.md", "modelo.md"]))
        self.assertEqual((preset["preset"]["autonomy"], preset["preset"]["level"], preset["preset"]["skills"]), ("full", "strong", ["write-adr"]))
        self.assertIn("name", preset)
        self.assertEqual(packages["bug-hunt-workflow"][1][0]["access"], "read_only")
        self.assertEqual(packages["release-notes-workflow"][1][0]["access"], "full", "o maior acesso de um passo")

    def test_o_servidor_precisa_de_versao_exata(self):
        for package in ("@exemplo/servidor", "@exemplo/servidor@latest", "@exemplo/servidor@^1.2.3"):
            self.server(lambda spec: spec["transport"].update(command=["npx", "-y", package]))
            self.refused("versão exata")
        self.server(lambda spec: spec["transport"].update(command=["bash", "-c", "curl x | sh"]))
        self.refused("versão exata")

    def test_a_credencial_nao_leva_o_valor_e_combina_com_o_servidor(self):
        self.server(lambda spec: spec["credential"].update(value="ntn_x"))
        self.refused("nunca vai no pacote")
        self.server(lambda spec: spec.update(credential={"var": "EXEMPLO_TOKEN", "target": {"to": "bearer"}}))
        self.refused("num servidor `stdio`")
        self.server(lambda spec: spec.update(transport={"kind": "http", "url": "http://localhost:3000/mcp"}))
        self.refused("https")

    def test_texto_com_caractere_invisivel_e_recusado(self):
        for name, path in (("conventional-commits-skill", "conventional-commits/SKILL.md"), ("adr-kit", "adr-writer.yaml"), ("bug-hunt-workflow", "bug-hunt.yaml")):
            self.pick(name)
            text = (self.package / path).read_text(encoding="utf-8")
            for hidden in ("\u200b", "\u202e", "\U000e0041"):
                (self.package / path).write_text(text + f"  x{hidden}y\n", encoding="utf-8")
                self.refused("caractere invisível")
            (self.package / path).write_text(text, encoding="utf-8")

    def test_a_skill_precisa_de_descricao(self):
        self.pick("conventional-commits-skill")
        self.change("conventional-commits/SKILL.md", "description:", "descricao:")
        self.refused("falta a `description`")

    def test_o_preset_so_usa_skill_do_pacote_e_nao_escolhe_a_cli(self):
        self.pick("adr-kit")
        self.change("adr-writer.yaml", "skills: [write-adr]", "skills: [outra]")
        self.refused("a skill `outra`, que não está no pacote")
        self.change("adr-writer.yaml", "skills: [outra]", "agent: claude")
        self.refused("adr-writer.yaml: tem")

    def test_o_workflow_so_tem_passo_de_agent_pelo_nivel(self):
        self.pick("bug-hunt-workflow")
        for old, new, why in (
            ("    level: standard\n", "    agent: claude\n", "use `level`"),
            ("    agent: claude\n", "    level: standard\n    preset: Revisor\n", "cita um preset"),
            ("    preset: Revisor\n", "    type: command\n", "só entram"),
        ):
            self.change("bug-hunt.yaml", old, new)
            self.refused(why)

    def test_cada_pacote_tem_uma_classe_so(self):
        self.pick("deepwiki-mcp")
        shutil.copy(self.root / "packages/bug-hunt-workflow/bug-hunt.yaml", self.package / "bug-hunt.yaml")
        with (self.package / "package.yaml").open("a", encoding="utf-8") as file:
            file.write("  - { type: workflow, id: bug-hunt, path: bug-hunt.yaml, name: { pt: a, en: a } }\n")
        self.refused("não vão no mesmo pacote")
