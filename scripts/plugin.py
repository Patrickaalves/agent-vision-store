"""As regras do tipo `plugin`: o que a loja mostra antes de instalar sai do `plugin.toml`, e nada dele é executado aqui.

O app confere de novo ao instalar, com o leitor do daemon, e recusa um pacote em que o manifesto peça algo diferente do índice.
"""
import re
import tomllib

ID = re.compile(r"[a-z][a-z0-9-]{1,31}")
SCOPE = re.compile(r"[a-z_]+:[a-z_]+")
API = 1
# O sandbox só enxerga o interpretador do sistema. Plugin com binário próprio pediria um pacote por sistema, que a loja ainda não tem.
INTERPRETER = re.compile(r"/usr/bin/[a-z0-9.]+")
ASKS = {"network", "scopes", "max_autonomy"}
# Onde um plugin pode aparecer, e a versão do agent-vision em que cada lugar nasceu. Um app mais antigo recusa o `plugin.toml` inteiro que
# cite um lugar que ele não conhece, então o `min_app` do pacote precisa ser pelo menos a maior delas.
LOCATIONS = {
    **dict.fromkeys(("palette", "task", "screen", "dashboard", "chat", "message", "project", "file", "session"), "0.41.0"),
    **dict.fromkeys(("task_details", "composer_toolbar", "composer_chip", "chat_header", "chat_banner", "turn_footer", "settings_section"), "0.42.0"),
}


def _line(value, most):
    return isinstance(value, str) and 0 < len(value) <= most and value.isprintable()


def _number(version):
    return tuple(int(part) for part in str(version).split(".") if part.isdigit())


def plugin(files, wanted_id, version, min_app):
    """`files` são os da pasta do plugin, pelo caminho dentro dela. Devolve os problemas e o que vai para o índice."""
    text = files.get("plugin.toml")
    if text is None:
        return ["falta o `plugin.toml` na pasta do plugin"], {}
    try:
        manifest = tomllib.loads(text.decode("utf-8"))
    except (UnicodeDecodeError, tomllib.TOMLDecodeError) as error:
        return [f"plugin.toml: {error}"], {}
    command, asks, gives = manifest.get("command"), manifest.get("permissions", {}), manifest.get("contributes", {})
    if not isinstance(command, list) or not command or not all(_line(part, 200) for part in command):
        return ["plugin.toml: `command` é uma lista de textos"], {}
    if not isinstance(asks, dict) or not isinstance(gives, dict):
        return ["plugin.toml: `permissions` e `contributes` são tabelas"], {}
    scopes, actions = asks.get("scopes", []), gives.get("actions", [])
    if not isinstance(scopes, list) or not all(isinstance(scope, str) and SCOPE.fullmatch(scope) for scope in scopes):
        return ["plugin.toml: `scopes` é uma lista como `tasks:read`"], {}
    if not isinstance(actions, list) or not all(isinstance(action, dict) and _line(action.get("label"), 80) for action in actions):
        return ["plugin.toml: cada item de `actions` tem um `label` de até 80 caracteres"], {}
    screens = [action for action in actions if action.get("location") == "screen"]
    places = {str(action.get("location")) for action in actions}
    unknown = sorted(places - set(LOCATIONS))
    newest = max((LOCATIONS[place] for place in places & set(LOCATIONS)), key=_number, default="0.0.0")
    late = sorted(place for place in places & set(LOCATIONS) if _number(LOCATIONS[place]) > _number(min_app))
    # O processo começa na `data/`, então `../main.ts` é um arquivo do pacote.
    missing = [part for part in command if part.startswith("../") and part[3:] not in files]
    settings = gives.get("settings")
    checks = (
        (manifest.get("id") == wanted_id and ID.fullmatch(wanted_id), f"`id` precisa ser `{wanted_id}`, o do item, com 2 a 32 letras minúsculas, números e hífens"),
        (manifest.get("version") == version, f"`version` precisa ser {version}, a do pacote"),
        (manifest.get("api") == API, f"`api` precisa ser {API}"),
        (INTERPRETER.fullmatch(command[0]), "`command` precisa começar por um interpretador de `/usr/bin`"),
        (not missing, f"`command` usa um arquivo que não está no pacote: {', '.join(missing)}"),
        (set(asks) <= ASKS, f"permissão que a loja não sabe mostrar: {', '.join(sorted(set(asks) - ASKS))}"),
        (isinstance(asks.get("network", False), bool), "`network` é verdadeiro ou falso"),
        (asks.get("max_autonomy") in (None, "read_only", "full"), "`max_autonomy` é `read_only` ou `full`"),
        (settings is None or settings in files, "`settings` aponta para um arquivo que não está no pacote"),
        (len(screens) <= 20, "até 20 telas"),
        (not unknown, f"`location` que o app não conhece: {', '.join(unknown)}; os lugares são {', '.join(LOCATIONS)}"),
        (not late, f"{', '.join(late)} só existe a partir do agent-vision {newest}: suba o `min_app` do package.yaml"),
    )
    found = [f"plugin.toml: {message}" for good, message in checks if not good]
    if any(name.split("/")[0] == "data" for name in files):
        found.append("`data/` é a pasta em que o plugin grava, e não vai no pacote")
    icon = next((action["icon"] for action in screens + actions if _line(action.get("icon"), 40)), None)
    return found, {
        "asks": {"network": asks.get("network", False), "scopes": sorted(set(scopes)), "max_autonomy": asks.get("max_autonomy"), "command": command},
        "offers": {"tools": gives.get("tools") is True, "events": gives.get("events") is True, "screens": [action["label"] for action in screens], "places": sorted(places - {"screen"}), "icon": icon},
    }
