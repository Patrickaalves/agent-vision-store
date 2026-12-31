#!/usr/bin/env bash
# Compila um plugin em Rust para Linux e Windows e grava em packages/<id>-plugin/plugin/bin/.
#
#     fontes/plugins/compilar.sh git            compila e grava
#     fontes/plugins/compilar.sh git --check    só confere que os binários do pacote são os deste código
#
# Rode no Ubuntu 24.04, com o rustup e o `gcc-mingw-w64-x86-64` instalados: outra versão deles muda os bytes.
set -euo pipefail
id="${1:?diga o plugin, como git}"
cd "$(dirname "$0")/$id"
bin="../../../packages/$id-plugin/plugin/bin"
# O SDK fica dentro da pasta do plugin: com uma dependência de fora, o cargo ordena o programa pelo caminho desta máquina.
# Sem os caminhos desta máquina, sem data e sem o ligador do sistema no Linux: o mesmo código dá os mesmos bytes.
common="--remap-path-prefix=$(dirname "$PWD")= --remap-path-prefix=${CARGO_HOME:-$HOME/.cargo}=/cargo"
export CARGO_TARGET_X86_64_UNKNOWN_LINUX_MUSL_RUSTFLAGS="$common -Clinker=rust-lld -Clinker-flavor=ld.lld"
export CARGO_TARGET_X86_64_PC_WINDOWS_GNU_RUSTFLAGS="$common -Clink-arg=-Wl,--no-insert-timestamp"
cargo build --release --locked --target x86_64-unknown-linux-musl --target x86_64-pc-windows-gnu
linux="target/x86_64-unknown-linux-musl/release/$id"
windows="target/x86_64-pc-windows-gnu/release/$id.exe"
if [[ "${2:-}" == --check ]]; then
  cmp "$linux" "$bin/$id" && cmp "$windows" "$bin/$id.exe" || {
    echo "O binário do pacote não é o deste código. Rode fontes/plugins/compilar.sh $id e suba a versão." >&2
    exit 1
  }
  echo "$id: os binários são os deste código"
else
  mkdir -p "$bin"
  install -m 755 "$linux" "$bin/$id"
  install -m 755 "$windows" "$bin/$id.exe"
fi
