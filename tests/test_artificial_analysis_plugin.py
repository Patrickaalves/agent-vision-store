"""Testes unitários do plugin artificial-analysis da loja (sem rede nem processo externo)."""

import importlib.util
import json
from pathlib import Path
import sys
import unittest

PLUGIN_DIR = Path(__file__).resolve().parents[1] / "packages" / "artificial-analysis-plugin" / "plugin"


def load_plugin():
    prev = sys.dont_write_bytecode
    sys.dont_write_bytecode = True
    sys.path.insert(0, str(PLUGIN_DIR))
    try:
        spec = importlib.util.spec_from_file_location("artificial_analysis_plugin_main", PLUGIN_DIR / "main.py")
        module = importlib.util.module_from_spec(spec)
        spec.loader.exec_module(module)
        return module
    finally:
        sys.path.remove(str(PLUGIN_DIR))
        sys.dont_write_bytecode = prev


class FakeCtx:
    def __init__(self, responses, config=None):
        self.responses = list(responses)
        self.config = config or {"tier": "free"}
        self.urls = []

    def http(self, method, url, headers=None, json=None, save=False):
        self.urls.append((method, url))
        return self.responses.pop(0)


class ArtificialAnalysisPluginTest(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.mod = load_plugin()

    def test_traduz_pagina_e_paginacao_do_contrato(self):
        payload = {
            "data": [
                {
                    "id": "m1",
                    "slug": "modelo-x",
                    "name": "Modelo X",
                    "model_creator": {"name": "Lab", "slug": "lab"},
                    "release_date": "2026-12-01",
                    "evaluations": {
                        "artificial_analysis_intelligence_index": 59.1,
                        "artificial_analysis_engineering_index": 37.6,
                    },
                    "artificial_analysis_intelligence_index_cost": {
                        "total_cost": 3495.62,
                        "cost_per_task": {"total_cost": 5.01},
                    },
                    "performance_v3": {
                        "mean_output_tokens_per_second": 120.5,
                        "mean_time_to_first_token_seconds": 0.4,
                    },
                    "pricing": {"price_1m_input_tokens": 1.25, "price_1m_output_tokens": 5.0},
                }
            ],
            "pagination": {"page": 1, "total_pages": 2},
        }
        ctx = FakeCtx([{"status": 200, "text": json.dumps(payload)}])
        plugin = self.mod.ArtificialAnalysisPlugin()
        reply = plugin.extension(ctx, "models/list", {})
        self.assertEqual(ctx.urls, [("GET", "https://artificialanalysis.ai/api/v2/language/models/free?page=1")])
        self.assertEqual(reply["next_cursor"], "2")
        self.assertEqual(reply["models"][0]["intelligence_index"], 59.1)
        self.assertEqual(reply["models"][0]["tokens_per_second"], 120.5)
        self.assertEqual(reply["models"][0]["price"]["input"], 1.25)

    def test_plano_pro_e_erros_de_chave_ou_limite(self):
        plugin = self.mod.ArtificialAnalysisPlugin()
        ctx = FakeCtx([{"status": 403, "text": ""}], config={"tier": "pro"})
        with self.assertRaises(Exception) as err:
            plugin.extension(ctx, "models/list", {"cursor": "3"})
        self.assertEqual(ctx.urls, [("GET", "https://artificialanalysis.ai/api/v2/language/models?page=3")])
        self.assertIn("Pro", str(err.exception))

        ctx429 = FakeCtx([{"status": 429, "text": ""}])
        with self.assertRaises(Exception) as err2:
            plugin.extension(ctx429, "models/list", {})
        self.assertIn("limite diário", str(err2.exception))


if __name__ == "__main__":
    unittest.main()
