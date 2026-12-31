#!/usr/bin/env python3
"""Confere os workflows com o leitor do próprio agent-vision.

    python3 scripts/check_workflows.py <av>

`store.py` garante o que a loja promete de um workflow, mas só o app sabe dizer se ele roda. Uma versão publicada não muda, então o erro precisa
aparecer aqui. Abre um daemon numa pasta temporária, manda cada texto para `POST /api/workflow-check` e não executa nenhum.
"""
import json
import os
from pathlib import Path
import subprocess
import sys
import tempfile
import time
import urllib.request

ROOT = Path(__file__).resolve().parents[1]
ADDRESS = "127.0.0.1:7399"


def ask(token, source):
    request = urllib.request.Request(
        f"http://{ADDRESS}/api/workflow-check", json.dumps({"source": source}).encode(), {"Authorization": f"Bearer {token}", "Content-Type": "application/json"}
    )
    with urllib.request.urlopen(request, timeout=10) as answer:
        return json.load(answer)


def main(av):
    files = sorted(path for folder in (ROOT / "packages").glob("*") for path in folder.rglob("*.yaml") if path.read_text(encoding="utf-8").startswith("version: 3\n"))
    if not files:
        raise SystemExit("nenhum workflow encontrado: ele começa por `version: 3`")
    failed = False
    with tempfile.TemporaryDirectory() as folder:
        env = {**os.environ, "AV_DB": f"{folder}/av.db", "AV_ADDR": ADDRESS, "AV_STORE_URL": "0", "AV_UPDATE_URL": "0"}
        daemon = subprocess.Popen([av, "daemon"], env=env, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
        try:
            for attempt in range(60):
                try:
                    token = Path(folder, "token").read_text(encoding="utf-8").strip()
                    ask(token, "")
                    break
                except OSError:
                    if attempt == 59 or daemon.poll() is not None:
                        raise SystemExit("o daemon não respondeu") from None
                    time.sleep(0.25)
            for path in files:
                for found in ask(token, path.read_text(encoding="utf-8")):
                    failed |= found["severity"] == "error"
                    print(f"{path.relative_to(ROOT)}:{found['line']}: {found['severity']}: {found['message']}. {found['fix']}")
        finally:
            daemon.terminate()
            daemon.wait(10)
    print(f"{len(files)} workflows conferidos")
    return int(failed)


if __name__ == "__main__":
    sys.exit(main(sys.argv[1]))
