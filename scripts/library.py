"""As regras do que vira algo do usuário no app: servidor MCP, skill, preset e workflow.

Tudo aqui é texto que a pessoa lê antes de instalar. Por isso caractere invisível é recusado: ele esconderia uma instrução. O app confere tudo de
novo ao receber o pacote, com o leitor dele.
"""
import json
import re

import yaml

VAR = re.compile(r"[A-Z][A-Z0-9_]{0,63}")
HEADER = re.compile(r"[A-Za-z0-9-]{1,64}")
TOOL = re.compile(r"[A-Za-z0-9_.-]{1,64}")
NAME = re.compile(r"[a-z0-9][a-z0-9_-]{0,31}")
URL = re.compile(r"https://[a-z0-9.-]+(/[A-Za-z0-9._~/-]*)?")
# A versão exata do pacote: sem ela, o que roda mudaria sem a loja saber.
PINNED = {"npx": re.compile(r"(@[a-z0-9._-]+/)?[a-z0-9._-]+@\d+\.\d+\.\d+(-[0-9A-Za-z.-]+)?"), "uvx": re.compile(r"[A-Za-z0-9._-]+==\d+\.\d+\.\d+")}
RESERVED = {"agent_vision", "agent-vision", "av", "code_index", "code-index", "orchestration", "skill", "skills", "memory"}
OWN_HEADERS = {"host", "content-type", "content-length", "accept", "mcp-session-id", "mcp-protocol-version"}
HIDDEN = re.compile(
    "[\\u0000-\\u0008\\u000b\\u000c\\u000e-\\u001f\\u007f-\\u009f\\u00ad\\u034f\\u061c\\u115f\\u1160\\u17b4\\u17b5\\u180b-\\u180f\\u200b-\\u200f\\u2028-\\u202e"
    "\\u2060-\\u206f\\u3164\\ufe00-\\ufe0f\\ufeff\\uffa0\\U000e0000-\\U000e0fff]"
)
LEVELS = ("light", "standard", "strong")
ACCESS = {"read-only": "read_only", "full": "full"}
MAX_SKILL = 256 * 1024
MAX_FILE = 512 * 1024
MAX_WORKFLOW = 256 * 1024


def _line(value, most):
    return isinstance(value, str) and 0 < len(value) <= most and value == value.strip() and value.isprintable()


def _both(value, most):
    return isinstance(value, dict) and set(value) == {"pt", "en"} and all(_line(text, most) for text in value.values())


def read(data, most):
    """O texto de um arquivo, ou por que ele não serve."""
    if len(data) > most:
        return None, f"passa de {most >> 10} KiB"
    try:
        text = data.decode("utf-8")
    except UnicodeDecodeError:
        return None, "não é texto UTF-8"
    found = HIDDEN.search(text)
    return (None, f"tem um caractere invisível (U+{ord(found.group()):04X})") if found else (text, None)


def _transport(value):
    if not isinstance(value, dict):
        return "`transport` é obrigatório"
    if value.get("kind") == "http":
        good = set(value) == {"kind", "url"} and isinstance(value["url"], str) and URL.fullmatch(value["url"])
        return None if good else "um servidor `http` tem uma `url` https, sem usuário, porta nem `?`"
    if value.get("kind") != "stdio" or not {"kind", "command"} <= set(value) <= {"kind", "command", "env"}:
        return "`transport` é `http`, com `url`, ou `stdio`, com `command` e `env`"
    command, env = value["command"], value.get("env", {})
    if not isinstance(command, list) or not all(_line(part, 300) for part in command) or not isinstance(env, dict):
        return "`command` é uma lista de textos, e `env`, um mapa"
    at = {"npx": 2, "uvx": 1}.get(command[0] if command else None)
    if at is None or len(command) <= at or (at == 2 and command[1] != "-y") or not PINNED[command[0]].fullmatch(command[at]):
        return "`command` abre por `npx -y <pacote>@<versão exata>` ou `uvx <pacote>==<versão exata>`"
    if not all(VAR.fullmatch(key) and _line(text, 300) for key, text in env.items()):
        return "`env` tem nomes como `NOME_ASSIM` e textos de até 300 caracteres"
    return None


def _credential(value, http):
    if not isinstance(value, dict) or not {"var", "target"} <= set(value) <= {"var", "target", "optional", "help"}:
        return "`credential` tem `var` e `target`, e pode ter `optional` e `help`. O valor nunca vai no pacote"
    target = value["target"]
    if not isinstance(value["var"], str) or not VAR.fullmatch(value["var"]) or not isinstance(target, dict):
        return "`credential.var` é o nome da variável, como `NOME_ASSIM`"
    if "help" in value and not _both(value["help"], 300) or not isinstance(value.get("optional", False), bool):
        return "`help` é um texto em `pt` e `en`, e `optional`, verdadeiro ou falso"
    if http:
        header = target.get("name")
        good = target == {"to": "bearer"} or set(target) == {"to", "name"} and target["to"] == "header" and isinstance(header, str) and HEADER.fullmatch(header) and header.lower() not in OWN_HEADERS
        return None if good else "num servidor `http`, `target` é `{to: bearer}` ou `{to: header, name: ...}`"
    good = set(target) == {"to", "var"} and target["to"] == "env" and isinstance(target["var"], str) and VAR.fullmatch(target["var"])
    return None if good else "num servidor `stdio`, `target` é `{to: env, var: ...}`"


def _tools(value):
    return isinstance(value, list) and all(isinstance(tool, str) and TOOL.fullmatch(tool) for tool in value) and len(set(value)) == len(value) <= 128


def server(item_id, data):
    """O `server.json` de um servidor MCP. Vai inteiro para o índice: é o que o app mostra e cria."""
    text, why = read(data, 64 * 1024)
    try:
        spec = json.loads(text) if text is not None else None
    except ValueError as error:
        why = str(error)
    if why or not isinstance(spec, dict):
        return [why or "não é um objeto"], {}
    if not {"transport"} <= set(spec) <= {"transport", "credential", "tools", "read_tools"}:
        return ["tem `transport`, e pode ter `credential`, `tools` e `read_tools`"], {}
    found = []
    if not NAME.fullmatch(item_id) or "__" in item_id or item_id in RESERVED:
        found.append(f"`{item_id}` não serve de nome de conexão: até 32 caracteres, e fora dos nomes do app")
    found += [why for why in [_transport(spec["transport"])] if why]
    if "credential" in spec and not found:
        found += [why for why in [_credential(spec["credential"], spec["transport"]["kind"] == "http")] if why]
    if not all(_tools(spec[name]) for name in ("tools", "read_tools") if name in spec):
        found.append("`tools` e `read_tools` são listas de nomes, sem repetir")
    return found, {"server": spec}


def skill(files):
    """A pasta de uma skill, pelo caminho dentro dela."""
    if "SKILL.md" not in files:
        return ["falta o `SKILL.md` na pasta da skill"], {}
    found = []
    for name, data in files.items():
        text, why = read(data, MAX_SKILL if name == "SKILL.md" else MAX_FILE)
        if why:
            found.append(f"{name}: {why}")
        elif name == "SKILL.md":
            head = re.match(r"---\n(.*?)\n---\n", text, re.S)
            if not head or not re.search(r"^description: *\S", head.group(1), re.M):
                found.append("SKILL.md: falta a `description` no cabeçalho, entre as linhas `---`")
    return found, {"files": sorted(files)}


def _yaml(data, most, loader):
    text, why = read(data, most)
    if why:
        return None, why
    try:
        value = yaml.load(text, Loader=loader)  # noqa: S506 - só devolve texto, lista e mapa
    except yaml.YAMLError as error:
        return None, str(error)
    return (value, None) if isinstance(value, dict) else (None, "não é um mapa")


def preset(data, loader):
    """O `.yaml` de um preset. Todo valor chega como texto."""
    spec, why = _yaml(data, 64 * 1024, loader)
    if why:
        return [why], {}
    needed, allowed = {"description", "instructions", "access"}, {"description", "instructions", "access", "isolated", "level", "skills"}
    if not needed <= set(spec) <= allowed:
        return [f"tem {', '.join(sorted(needed))}, e pode ter {', '.join(sorted(allowed - needed))}"], {}
    text, skills = spec["instructions"], spec.get("skills", [])
    checks = (
        (_both(spec["description"], 300), "`description`: `pt` e `en`, até 300 caracteres"),
        (isinstance(text, str) and text.strip() and len(text) <= 20_000, "`instructions`: até 20 mil caracteres"),
        (isinstance(text, str) and "{{" not in text, "`instructions` não pode citar `{{ }}`"),
        (spec["access"] in ACCESS, "`access` é `read-only` ou `full`"),
        (spec.get("isolated", "false") in ("true", "false"), "`isolated` é `true` ou `false`"),
        (spec.get("level", "light") in LEVELS, "`level` é `light`, `standard` ou `strong`"),
        (isinstance(skills, list) and all(isinstance(name, str) for name in skills), "`skills` é a lista dos itens `skill` do pacote"),
    )
    found = [message for good, message in checks if not good]
    if found:
        return found, {}
    out = {"description": spec["description"], "instructions": text.strip(), "autonomy": ACCESS[spec["access"]], "isolated": spec.get("isolated") == "true"}
    return [], {"preset": {**out, **({"level": spec["level"]} if "level" in spec else {}), **({"skills": skills} if skills else {})}}


def workflow(data, loader):
    """O arquivo de um workflow. Aqui fica o que a loja garante; se ele roda, quem confere é o leitor do app, ao receber o pacote."""
    spec, why = _yaml(data, MAX_WORKFLOW, loader)
    if why:
        return [why], {}
    steps = spec.get("steps")
    if spec.get("version") != "3" or not isinstance(steps, list) or not steps or not all(isinstance(step, dict) for step in steps):
        return ["é um workflow `version: 3`, com `steps`"], {}
    found, access = [], "read_only"
    for step in steps:
        name = step.get("id", "?")
        if step.get("type", "agent") not in ("agent", "confirm", "reduce"):
            found.append(f"o passo `{name}` é do tipo `{step['type']}`: só entram `agent`, `confirm` e `reduce`")
        elif "preset" in step or "skills" in step:
            found.append(f"o passo `{name}` cita um preset ou uma skill, que na máquina de quem instala podem ser outros")
        elif step.get("type", "agent") == "agent" and step.get("permission", "read-only") not in ACCESS:
            found.append(f"o passo `{name}`: `permission` é `read-only` ou `full`")
        elif step.get("permission") == "full":
            access = "full"
        if "agent" in step:
            found.append(f"o passo `{name}` escolhe uma CLI que a pessoa pode não ter: use `level`")
    return found, {"access": access}
