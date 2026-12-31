#!/usr/bin/env bash
# O README do Pesquisar 0.2.0, já registrado, manda rodar este arquivo.
exec "$(dirname "$0")/../compilar.sh" search "$@"
