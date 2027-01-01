"""Prova, num agent-vision temporário, que um workflow chama um app do Dify e que o Dify dispara um workflow do projeto.

    python3 fontes/plugins/dify/ponta-a-ponta.py <av>

O daemon, o sandbox, o motor de workflows e o bot são os de verdade; o Dify é um servidor falso com as rotas que o plugin usa. Não gasta modelo.
Leva pouco mais de um minuto: é o menor intervalo da agenda de um plugin. Requer Node 22.18 e bubblewrap.
"""
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
import json
import os
from pathlib import Path
import shutil
import socket
import subprocess
import sys
import tempfile
import threading
import time
from urllib.error import HTTPError, URLError
from urllib.parse import parse_qs, urlsplit
from urllib.request import build_opener, ProxyHandler, Request
import uuid

PLUGIN = Path(__file__).resolve().parents[3] / "packages/dify-plugin/plugin"
WS, DOUBLE, CALLER = (str(uuid.uuid4()) for _ in range(3))
NAMES = {DOUBLE: "Dobrar", CALLER: "Chamador"}
JOBS, RUNS, SEEN = {}, {DOUBLE: [], CALLER: []}, []
TOKEN = "dpat_de_mentira"

IDA = """version: 3
name: ida
title: O workflow chama o Dify
inputs:
  - { id: entradas, prompt: Entradas, type: text, required: true }
steps:
  - id: rodar
    tool: dify__run
    inputs: { app: Dobrar, inputs: "{{ inputs.entradas }}", wait_seconds: 0 }
    timeout: 120s
  - id: esperar
    tool: dify__wait
    inputs: { app: Dobrar, job_id: "{{ steps.rodar.json.job_id }}", wait_seconds: 30 }
    timeout: 120s
  - id: resposta
    type: reduce
    op: template
    template: "dobro={{ steps.esperar.json.outputs.dobro }}"
"""
VOLTA = """version: 3
name: volta
title: O Dify chama o workflow, que responde ao Dify
inputs:
  - { id: resultado, prompt: Resultado, type: text, required: true }
steps:
  - id: recebido
    type: reduce
    op: template
    template: "{{ inputs.resultado }}"
  - id: responder
    tool: dify__run
    inputs: { app: Dobrar, inputs: '{"n": 21}', wait_seconds: 30 }
    timeout: 120s
"""


class Dify(BaseHTTPRequestHandler):
    def log_message(self, *_):
        pass

    def reply(self, body, status=200):
        data = json.dumps(body).encode()
        self.send_response(status)
        self.send_header("content-type", "application/json")
        self.send_header("content-length", str(len(data)))
        self.end_headers()
        self.wfile.write(data)

    def handle_any(self, body=None):
        url = urlsplit(self.path)
        path, query = url.path.removeprefix("/openapi/v1"), parse_qs(url.query)
        parts = path.strip("/").split("/")
        SEEN.append((self.command, path))
        page = lambda data: {"page": 1, "limit": 20, "total": len(data), "has_more": False, "data": data}
        app = lambda id: {"id": id, "name": NAMES[id], "mode": "workflow"}
        if path == "/_version":
            return self.reply({"version": "1.21.0", "edition": "COMMUNITY"})
        if self.headers.get("authorization") != f"Bearer {TOKEN}":
            return self.reply({"code": "unauthorized", "message": "sem token", "status": 401}, 401)
        if path == "/workspaces":
            return self.reply(page([{"id": WS, "name": "w", "role": "owner"}]))
        if path == "/apps":
            return self.reply(page([app(id) for id in NAMES if query.get("name", [""])[0].lower() in NAMES[id].lower()]))
        if path == "/mcp":
            call = body["params"]["arguments"]["input"]
            key = call["idempotency_key"]
            JOBS.setdefault(key, {"id": str(uuid.uuid4()), "run_id": str(uuid.uuid4()), "n": call["inputs"]["n"], "at": time.time()})
            return self.reply({"jsonrpc": "2.0", "id": body["id"], "result": {"content": [], "structuredContent": self.state(JOBS[key])}})
        if len(parts) == 4 and parts[2] == "jobs":
            job = next(j for j in JOBS.values() if parts[3] == j["id"] + ":wait")
            end = time.time() + int(query["wait_seconds"][0])
            while self.state(job)["status"] == "running" and time.time() < end:
                time.sleep(.1)
            return self.reply(self.state(job))
        if parts[0] == "apps" and parts[1] in NAMES:
            if len(parts) == 2:
                return self.reply({"info": app(parts[1]), "input_schema": {"type": "object", "properties": {"inputs": {"type": "object", "properties": {"n": {"type": "number"}}, "required": ["n"]}}, "required": ["inputs"]}})
            if parts[2] == "versions":
                return self.reply(page([{"id": "v", "current": True}]))
            if parts[2] == "runs" and len(parts) == 3:
                return self.reply({"limit": 50, "has_more": False, "data": RUNS[parts[1]]})
            if parts[2] == "runs":
                return self.reply(next(r for r in RUNS[parts[1]] if r["id"] == parts[3]))
        self.reply({"code": "not_found", "message": path, "status": 404}, 404)

    @staticmethod
    def state(job):
        done = time.time() > job["at"] + 2
        if done and not any(r["id"] == job["run_id"] for r in RUNS[DOUBLE]):
            RUNS[DOUBLE].insert(0, {"id": job["run_id"], "status": "succeeded", "finished_at": int(time.time()), "outputs": {}})
        return {"hints": [], "id": job["id"], "run_id": job["run_id"], "status": "succeeded" if done else "running", "conversation_id": None, "answer": None,
                "outputs": {"dobro": job["n"] * 2} if done else {}, "error": None, "note": None}

    def do_GET(self):
        self.handle_any()

    def do_POST(self):
        self.handle_any(json.loads(self.rfile.read(int(self.headers["content-length"]))))


def main(av, tmp):
    server = ThreadingHTTPServer(("127.0.0.1", 0), Dify)
    threading.Thread(target=server.serve_forever, daemon=True).start()
    origin = f"http://127.0.0.1:{server.server_port}"
    with socket.socket() as sock:
        sock.bind(("127.0.0.1", 0))
        addr = f"127.0.0.1:{sock.getsockname()[1]}"
    env = {"PATH": "/usr/bin:/bin", "HOME": str(tmp), "AV_ADDR": addr, "AV_DB": str(tmp / "db"), "AV_STORE_URL": "0", "AV_UPDATE_URL": "0",
           "AV_CLAUDE_BIN": "/usr/bin/false", "DIFY_TOKEN": TOKEN}
    opener = build_opener(ProxyHandler({}))

    def api(path, body=None, method=None):
        headers = {"Content-Type": "application/json", "Authorization": "Bearer " + (tmp / "token").read_text().strip()}
        request = Request(f"http://{addr}/api{path}", None if body is None else json.dumps(body).encode(), headers, method=method)
        try:
            with opener.open(request, timeout=30) as answer:
                return json.load(answer)
        except HTTPError as error:
            raise RuntimeError(f"{path}: {error.code} {error.read().decode()}") from None

    def cli(*args):
        subprocess.run([av, "plugin", *map(str, args)], cwd=tmp, env=env, timeout=45, check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)

    def until(what, seconds, check):
        end = time.time() + seconds
        while time.time() < end:
            if found := check():
                return found
            time.sleep(.3)
        raise TimeoutError(f"{what}\n" + "\n".join(line["line"] for line in api("/plugins/dify/logs")[-15:]))

    def ended(run):
        def check():
            found = api(f"/workflow-runs/{run}")
            return found if found["run"]["status"] in ("succeeded", "failed", "canceled", "cancelled") else None
        found = until(f"a execução {run} não acabou", 60, check)
        steps = {step["step"]: step for step in found["steps"]}
        assert found["run"]["status"] == "succeeded", json.dumps(steps, indent=1, ensure_ascii=False)
        return steps

    folder = tmp / "projeto"
    folder.mkdir()
    subprocess.run(["git", "init", "-q", folder], check=True)
    source = tmp / "dify"
    shutil.copytree(PLUGIN, source, ignore=shutil.ignore_patterns("data"))
    daemon = subprocess.Popen([av, "daemon"], env=env, cwd=tmp, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    try:
        def ready():
            assert daemon.poll() is None, "o daemon terminou"
            try:
                return api("/plugins") is not None
            except (FileNotFoundError, URLError):
                return False
        for _ in range(150):
            if ready():
                break
            time.sleep(.1)
        project = api("/projects", {"path": str(folder), "name": "projeto"})["id"]
        cli("install", source)
        cli("enable", "dify", "--yes")
        api("/plugins/dify/config", {"url": origin, "watch": "Chamador, Dobrar"}, "PUT")
        # Os dois já vigiados desde sempre: poupa a primeira volta da agenda, que só anota a hora.
        data = tmp / "plugins/dify/data"
        data.mkdir(exist_ok=True)
        (data / "watch.json").write_text(json.dumps({"since": {CALLER: 1, DOUBLE: 1}}))
        policy = tmp / "policy.json"
        policy.write_text(json.dumps({
            "http": [{"host": origin, "auth": {"source": {"from": "env", "var": "DIFY_TOKEN"}, "scheme": "bearer"}}], "tools_without_preset": True, "interval_secs": 60,
        }))
        cli("extensions", "dify", "--apply", policy, "--yes")
        api("/workflows", {"name": "ida", "source": IDA})
        api("/workflows", {"name": "volta", "source": VOLTA})
        bot = api("/bots", {"name": "Dify", "description": "", "instructions": "", "home_project": project, "link_ids": [], "triggers": [{
            "event": "plugin_event", "source": {"plugin": "dify", "trigger": "run_succeeded"}, "action": "workflow", "prompt": "",
            "workflow": {"name": "volta", "inputs": {"resultado": "{{event.body}}"}},
        }]})

        steps = ended(api("/workflows/ida/run", {"project": project, "inputs": {"entradas": '{"n": 4}'}})["id"])
        # O motor marca o que veio de fora como dado.
        assert steps["resposta"]["output"] == "dobro=<data>8</data>", steps["resposta"]
        print("ok: um workflow do agent-vision chamou o app do Dify, esperou e usou a resposta", flush=True)

        # Alguém roda o Chamador no Dify. O `Dobrar` acima também acabou, mas quem o começou foi o plugin.
        RUNS[CALLER].append({"id": str(uuid.uuid4()), "status": "succeeded", "finished_at": int(time.time()), "outputs": {"pedido": "revisar o README"}, "inputs": {}, "error": None})
        run = until("o Dify não disparou o workflow", 130, lambda: api(f"/workflow-runs?origin={bot['id']}"))
        assert len(run) == 1, run
        steps = ended(run[0]["id"])
        assert "revisar o README" in steps["recebido"]["output"], steps["recebido"]
        assert steps["responder"]["output_json"]["outputs"] == {"dobro": 42}, steps["responder"]
        print("ok: uma execução do Dify disparou o workflow do projeto, que recebeu a saída e chamou o Dify de volta", flush=True)
        time.sleep(1)
        assert len(api(f"/workflow-runs?origin={bot['id']}")) == 1
        log = "\n".join(line["line"] for line in api("/plugins/dify/logs"))
        assert TOKEN not in log and TOKEN not in (data / "watch.json").read_text()
        assert not [entry for entry in SEEN if entry[0] not in ("GET", "POST")]
    finally:
        daemon.terminate()
        daemon.wait(15)
        server.shutdown()


if __name__ == "__main__":
    with tempfile.TemporaryDirectory(prefix="av-dify-") as folder:
        main(os.path.abspath(sys.argv[1]), Path(folder))
