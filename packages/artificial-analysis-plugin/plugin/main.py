"""Plugin do Artificial Analysis para a loja: benchmarks e preços de modelos pela API v2.

- Só responde a `models/list`. Quem decide quando consultar é o usuário, e quem guarda o resultado é o daemon.
- Uma página por pedido: `cursor` é o número da página seguinte, e `page` é o único parâmetro que a API aceita.
- A chave fica no Cofre e é injetada pelo daemon via `http/request` (sem rede direta nem segredo no plugin).
"""

import json
import math

import av_plugin_sdk as sdk

HOST = "artificialanalysis.ai"


def number(value, positive):
    if isinstance(value, bool) or not isinstance(value, (int, float)):
        return None
    val = float(value)
    if not math.isfinite(val):
        return None
    if val > 0.0 or (not positive and val == 0.0):
        return val
    return None


def first(*options):
    for option in options:
        if option is not None:
            return option
    return None


def get_dict(value, key):
    if isinstance(value, dict):
        sub = value.get(key)
        if isinstance(sub, dict):
            return sub
    return {}


def parse_model(item):
    if not isinstance(item, dict):
        return {}
    evaluations = get_dict(item, "evaluations")
    perf_v3 = get_dict(item, "performance_v3")
    perf = get_dict(item, "performance")
    pricing = get_dict(item, "pricing")
    cost = get_dict(item, "artificial_analysis_intelligence_index_cost")
    cost_per_task = get_dict(cost, "cost_per_task")
    creator = get_dict(item, "model_creator")

    def index(key):
        return number(evaluations.get(f"artificial_analysis_{key}_index"), False)

    # `performance` (medianas) vem todo nulo a partir de 10/12/2026: `performance_v3` é a fonte.
    def speed(mean, median, positive):
        return first(number(perf_v3.get(mean), positive), number(perf.get(median), positive))

    def price(key):
        return number(pricing.get(f"price_1m_{key}_tokens"), False)

    pairs = (
        ("id", item.get("id")),
        ("slug", item.get("slug")),
        ("name", item.get("name")),
        ("creator", first(creator.get("name"), creator.get("slug"))),
        ("release_date", item.get("release_date")),
        ("intelligence_index", index("intelligence")),
        ("engineering_index", index("engineering")),
        ("finance_index", index("finance_and_accounting")),
        ("legal_index", index("legal")),
        ("healthcare_index", index("healthcare_and_medical")),
        ("strategy_index", index("strategy_and_ops")),
        ("economics_index", index("economics")),
        ("index_cost_usd", number(cost.get("total_cost"), True)),
        ("index_cost_per_task_usd", number(cost_per_task.get("total_cost"), True)),
        ("tokens_per_second", speed("mean_output_tokens_per_second", "median_output_tokens_per_second", True)),
        ("ttft_seconds", speed("mean_time_to_first_token_seconds", "median_time_to_first_token_seconds", False)),
        ("ttfa_seconds", speed("mean_time_to_first_answer_token_seconds", "median_time_to_first_answer_token_seconds", False)),
        ("price", {
            "input": price("input"),
            "output": price("output"),
            "cached": price("cache_hit"),
            "cache_write": price("cache_write"),
        }),
    )
    return {k: v for k, v in pairs if v is not None}


def read_page(payload, page):
    if not isinstance(payload, dict) or not isinstance(payload.get("data"), list):
        raise sdk.PluginError("resposta fora do formato: falta `data`", sdk.PLUGIN_ERROR)
    items = payload["data"]
    pages = payload.get("pagination") if isinstance(payload.get("pagination"), dict) else {}
    has_more = pages.get("has_more")
    if isinstance(has_more, bool):
        more = has_more
    else:
        cur = pages.get("page")
        total = pages.get("total_pages")
        more = isinstance(cur, int) and isinstance(total, int) and not isinstance(cur, bool) and not isinstance(total, bool) and cur < total
    if not items and more:
        raise sdk.PluginError("a API devolveu uma página vazia dizendo que há mais", sdk.PLUGIN_ERROR)
    return {
        "models": [parse_model(item) for item in items],
        "next_cursor": str(page + 1) if more else None,
    }


def list_models(ctx, params):
    params = params if isinstance(params, dict) else {}
    config = params.get("config") if isinstance(params.get("config"), dict) else (ctx.config or {})
    pro = config.get("tier") == "pro"
    cursor = params.get("cursor")
    try:
        page = max(1, int(cursor)) if isinstance(cursor, str) and cursor.isdigit() else 1
    except ValueError:
        page = 1
    path = "/language/models" if pro else "/language/models/free"
    reply = ctx.http("GET", f"https://{HOST}/api/v2{path}?page={page}")
    status = reply.get("status", 0)
    if status == 403 and pro:
        raise sdk.PluginError("esta chave não alcança o plano Pro (HTTP 403): escolha o plano gratuito ou use uma chave Pro")
    if status in (401, 403):
        raise sdk.PluginError("a chave foi recusada: confira a chave ou o plano escolhido")
    if status == 429:
        raise sdk.PluginError("o limite diário da API acabou: tente mais tarde")
    if status < 200 or status >= 300:
        raise sdk.PluginError(f"o serviço respondeu HTTP {status}")
    try:
        payload = json.loads(reply.get("text") or "null")
    except json.JSONDecodeError:
        payload = None
    return read_page(payload, page)


class ArtificialAnalysisPlugin(sdk.Plugin):
    def extension(self, ctx, method, params):
        if method == "models/list":
            return list_models(ctx, params)
        return NotImplemented


if __name__ == "__main__":
    sdk.run(ArtificialAnalysisPlugin())
