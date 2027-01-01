"""As regras do tipo `plugin`: o que a loja mostra antes de instalar sai do `plugin.toml`, e nada dele é executado aqui.

O app confere de novo ao instalar, com o leitor do daemon, e recusa um pacote em que o manifesto peça algo diferente do índice.
"""
import re
import tomllib

ID = re.compile(r"[a-z][a-z0-9-]{1,31}")
SCOPE = re.compile(r"[a-z_]+:[a-z_]+")
API = 1
# O sandbox só enxerga o interpretador do sistema e a pasta do plugin.
INTERPRETER = re.compile(r"/usr/bin/[a-z0-9.]+")
# Ou um programa do próprio pacote, com os dois sistemas na mesma pasta: `bin/nome` no Linux e `bin/nome.exe` no Windows.
PROGRAM = re.compile(r"bin/[a-z][a-z0-9-]{0,39}")
# Só a partir desta versão o agent-vision marca o programa como executável ao instalar.
PROGRAM_APP = "0.45.0"
ASKS = {"network", "scopes", "max_autonomy"}
# Onde um plugin pode aparecer, e a versão do agent-vision em que cada lugar nasceu. Um app mais antigo recusa o `plugin.toml` inteiro que
# cite um lugar que ele não conhece, então o `min_app` do pacote precisa ser pelo menos a maior delas.
LOCATIONS = {
    **dict.fromkeys(("palette", "task", "screen", "dashboard", "chat", "message", "project", "file", "session"), "0.41.0"),
    **dict.fromkeys(("task_details", "composer_toolbar", "composer_chip", "chat_header", "chat_banner", "turn_footer", "settings_section"), "0.42.0"),
}

# Um app mais antigo também recusa o `plugin.toml` com um campo ou uma capacidade que ele não conhece.
SECRETS_APP = "0.45.1"


def _line(value, most):
    return isinstance(value, str) and 0 < len(value) <= most and value.isprintable()


def _number(version):
    return tuple(int(part) for part in str(version).split(".") if part.isdigit())


def _x64(data, windows):
    """O arquivo é um programa de 64 bits (x86-64) do sistema certo. Lê só o cabeçalho."""
    if windows:
        at = int.from_bytes(data[0x3C:0x40], "little")
        return data[:2] == b"MZ" and data[at:at + 6] == b"PE\0\0\x64\x86"
    return data[:5] == b"\x7fELF\x02" and data[18:20] == b"\x3e\0"


def _program(command, files, min_app):
    """Os problemas de um `command` que é um programa do pacote."""
    found = []
    for name, windows in ((command[0], False), (f"{command[0]}.exe", True)):
        if name not in files:
            found.append(f"falta `{name}`: o pacote leva o programa do Linux e o do Windows")
        elif not _x64(files[name], windows):
            found.append(f"`{name}` não é um programa de {'Windows' if windows else 'Linux'} x86-64")
    if _number(min_app) < _number(PROGRAM_APP):
        found.append(f"programa próprio só roda a partir do agent-vision {PROGRAM_APP}: suba o `min_app` do package.yaml")
    return found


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
    provides = manifest.get("provides")
    speech = isinstance(provides, dict) and "speech" in (provides.get("capabilities") or [])
    newer = [name for name, used in (("secrets", "secrets" in manifest), ("http", "http" in manifest), ("speech", speech)) if used]
    checks = (
        (manifest.get("id") == wanted_id and ID.fullmatch(wanted_id), f"`id` precisa ser `{wanted_id}`, o do item, com 2 a 32 letras minúsculas, números e hífens"),
        (manifest.get("version") == version, f"`version` precisa ser {version}, a do pacote"),
        (manifest.get("api") == API, f"`api` precisa ser {API}"),
        (INTERPRETER.fullmatch(command[0]) or PROGRAM.fullmatch(command[0]), "`command` precisa começar por um interpretador de `/usr/bin` ou por um programa do pacote, como `bin/nome`"),
        (not missing, f"`command` usa um arquivo que não está no pacote: {', '.join(missing)}"),
        (set(asks) <= ASKS, f"permissão que a loja não sabe mostrar: {', '.join(sorted(set(asks) - ASKS))}"),
        (isinstance(asks.get("network", False), bool), "`network` é verdadeiro ou falso"),
        (asks.get("max_autonomy") in (None, "read_only", "full"), "`max_autonomy` é `read_only` ou `full`"),
        (settings is None or settings in files, "`settings` aponta para um arquivo que não está no pacote"),
        (len(screens) <= 20, "até 20 telas"),
        (not unknown, f"`location` que o app não conhece: {', '.join(unknown)}; os lugares são {', '.join(LOCATIONS)}"),
        (not late, f"{', '.join(late)} só existe a partir do agent-vision {newest}: suba o `min_app` do package.yaml"),
        (not newer or _number(min_app) >= _number(SECRETS_APP), f"{', '.join(newer)} só existe a partir do agent-vision {SECRETS_APP}: suba o `min_app` do package.yaml"),
    )
    found = [f"plugin.toml: {message}" for good, message in checks if not good]
    if PROGRAM.fullmatch(command[0]):
        found += [f"plugin.toml: {message}" for message in _program(command, files, min_app)]
    if any(name.split("/")[0] == "data" for name in files):
        found.append("`data/` é a pasta em que o plugin grava, e não vai no pacote")
    icon = next((action["icon"] for action in screens + actions if _line(action.get("icon"), 40)), None)
    return found, {
        "asks": {"network": asks.get("network", False), "scopes": sorted(set(scopes)), "max_autonomy": asks.get("max_autonomy"), "command": command},
        "offers": {"tools": gives.get("tools") is True, "events": gives.get("events") is True, "screens": [action["label"] for action in screens], "places": sorted(places - {"screen"}), "icon": icon},
    }
