#!/usr/bin/env bash
# Compila o plugin para Linux e Windows e grava em packages/search-plugin/plugin/bin/.
# Com --check, só confere que os binários do pacote são os deste código.
# Rode no Ubuntu 24.04, com o rustup e o `gcc-mingw-w64-x86-64` instalados: outra versão deles muda os bytes.
set -euo pipefail
cd "$(dirname "$0")"
bin=../../../packages/search-plugin/plugin/bin
# Sem os caminhos desta máquina, sem data e sem o ligador do sistema no Linux: o mesmo código dá os mesmos bytes.
common="--remap-path-prefix=$PWD=/search --remap-path-prefix=${CARGO_HOME:-$HOME/.cargo}=/cargo"
export CARGO_TARGET_X86_64_UNKNOWN_LINUX_MUSL_RUSTFLAGS="$common -Clinker=rust-lld -Clinker-flavor=ld.lld"
export CARGO_TARGET_X86_64_PC_WINDOWS_GNU_RUSTFLAGS="$common -Clink-arg=-Wl,--no-insert-timestamp"
cargo build --release --locked --target x86_64-unknown-linux-musl --target x86_64-pc-windows-gnu
linux=target/x86_64-unknown-linux-musl/release/search
windows=target/x86_64-pc-windows-gnu/release/search.exe
if [[ "${1:-}" == --check ]]; then
  cmp "$linux" "$bin/search" && cmp "$windows" "$bin/search.exe" || {
    echo "O binário do pacote não é o deste código. Rode fontes/plugins/search/compilar.sh e suba a versão." >&2
    exit 1
  }
  echo "Os binários são os deste código"
else
  mkdir -p "$bin"
  install -m 755 "$linux" "$bin/search"
  install -m 755 "$windows" "$bin/search.exe"
fi
