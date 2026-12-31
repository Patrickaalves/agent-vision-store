"""Testes unitários do plugin ai-memory da loja (sem rede nem processo externo)."""

import importlib.util
import json
from pathlib import Path
import sys
import unittest

PLUGIN_DIR = Path(__file__).resolve().parents[1] / "packages" / "ai-memory-plugin" / "plugin"


def load_plugin():
    prev = sys.dont_write_bytecode
    sys.dont_write_bytecode = True
    sys.path.insert(0, str(PLUGIN_DIR))
    try:
        spec = importlib.util.spec_from_file_location("ai_memory_plugin_main", PLUGIN_DIR / "main.py")
        module = importlib.util.module_from_spec(spec)
        spec.loader.exec_module(module)
        return module
    finally:
        sys.path.remove(str(PLUGIN_DIR))
        sys.dont_write_bytecode = prev


class FakeCtx:
    def __init__(self, config=None):
        self.config = config or {"url": "http://127.0.0.1:49374"}
        self.calls = []

    def http(self, method, url, headers=None, json=None, save=False):
        self.calls.append((method, url, headers or {}, json))
        msg_method = (json or {}).get("method")
        req_id = (json or {}).get("id")
        if msg_method == "initialize":
            return {
                "status": 200,
                "text": '{"jsonrpc":"2.0","id":%d,"result":{}}' % req_id,
                "headers": {"mcp-session-id": "sess-1"},
            }
        if msg_method == "notifications/initialized":
            return {"status": 202, "text": ""}
        if msg_method == "tools/list":
            payload = {
                "jsonrpc": "2.0",
                "id": req_id,
                "result": {
                    "tools": [
                        {
                            "name": "memory_query",
                            "inputSchema": {
                                "type": "object",
                                "properties": {"query": {"type": "string"}, "project": {"type": "string"}},
                                "required": ["query", "project"],
                            },
                        },
                        {"name": "memory_write_page", "inputSchema": {"type": "object"}},
                        {"name": "memory_delete_page", "inputSchema": {"type": "object"}},
                    ]
                },
            }
            return {"status": 200, "text": _dumps(payload)}
        if msg_method == "tools/call":
            args = json["params"]["arguments"]
            payload = {
                "jsonrpc": "2.0",
                "id": req_id,
                "result": {"content": [{"type": "text", "text": _dumps(args)}]},
            }
            return {"status": 200, "text": _dumps(payload)}
        raise AssertionError(f"método inesperado: {msg_method}")


def _dumps(value):
    return json.dumps(value, ensure_ascii=False)


class AiMemoryPluginTest(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.mod = load_plugin()

    def test_endpoint_e_parse_sse(self):
        self.assertEqual(self.mod.endpoint_of({}), "http://127.0.0.1:49374/mcp")
        self.assertEqual(self.mod.endpoint_of({"url": "http://127.0.0.1:49374/"}), "http://127.0.0.1:49374/mcp")
        self.assertEqual(self.mod.endpoint_of({"url": "https://mem.exemplo.com/mcp/"}), "https://mem.exemplo.com/mcp")
        sse = 'event: message\ndata: {"jsonrpc":"2.0","id":7,"result":{"ok":true}}\n\n'
        self.assertTrue(self.mod.parse_rpc_body(sse, 7)["result"]["ok"])

    def test_filtra_ferramentas_respeita_autonomia_e_fixa_projeto(self):
        plugin = self.mod.AiMemoryPlugin()
        ctx = FakeCtx()
        listed = plugin.extension(ctx, "tools/list", {"context": {}})
        self.assertEqual([t["name"] for t in listed["tools"]], ["memory_query", "memory_write_page"])
        self.assertTrue(listed["tools"][0]["annotations"]["readOnlyHint"])
        self.assertFalse(listed["tools"][1]["annotations"]["readOnlyHint"])
        self.assertNotIn("project", listed["tools"][0]["inputSchema"]["properties"])
        self.assertEqual(listed["tools"][0]["inputSchema"]["required"], ["query"])
        # Sessão MCP foi reenviada no tools/list.
        self.assertEqual(ctx.calls[2][2]["mcp-session-id"], "sess-1")

        # Tarefa somente leitura não grava.
        denied = plugin.extension(
            ctx,
            "tools/call",
            {"name": "memory_write_page", "arguments": {}, "context": {"autonomy": "read_only", "folder": "/repo/app"}},
        )
        self.assertTrue(denied["isError"])

        # Projeto informado pelo agent é sobrescrito pela pasta do projeto.
        reply = plugin.extension(
            ctx,
            "tools/call",
            {
                "name": "memory_query",
                "arguments": {"query": "decisoes", "project": "alheio"},
                "context": {"autonomy": "read_only", "folder": "/repo/meu-app"},
            },
        )
        sent = json.loads(reply["content"][0]["text"])
        self.assertEqual(sent, {"query": "decisoes", "workspace": "default", "project": "meu-app"})

        # account/test funciona e informa o endereço.
        tested = plugin.extension(ctx, "account/test", {})
        self.assertIn("127.0.0.1:49374/mcp", tested["note"])


if __name__ == "__main__":
    unittest.main()
