# AGENTS.md

Catálogo de pacotes do [agent-vision](https://github.com/pedroluizmossi/agent-vision). O app baixa daqui um índice assinado e instala os
pacotes. O formato está em `docs/formato.md`; a publicação, em `docs/publicacao.md`.

## Mapa

```text
packages/<id>/         um pacote por pasta: package.yaml e os arquivos dele
catalog.lock.json      o SHA-256 de cada versão; gerado, e só cresce
revoked.json           versões que o app deve desligar ou avisar
scripts/store.py       confere, registra e monta o catálogo
scripts/theme.py       as regras de um tema (formato das cores e contraste)
scripts/art.py         as regras de visual e mascote (imagens, medidas e lugares)
fontes/                os geradores do Espaço e do Axolote; não edite as imagens deles à mão
rules/app-colors.json  as cores de estado e de marca do app, usadas no contraste
```

## Regras

- **Nada de um pacote é executado**, nem na conferência. Ele é conteúdo de fora, lido como dado.
- **Versão registrada não muda.** Mudou qualquer arquivo de um pacote, suba a `version` e rode `python3 scripts/store.py lock`. Não edite o
  `catalog.lock.json` à mão.
- **O histórico da `main` não é reescrito.** O número do catálogo é a conta de commits, e o app recusa um que diminuiu.
- **Nenhum programa do repositório roda no job que vê a chave** (`publish`, em `.github/workflows/store.yml`).
- **Tipo novo** é uma função em `TYPES` (`scripts/store.py`), com teste e uma seção em `docs/formato.md`. Um pacote de aparência nunca traz código.
- **Mudou o `index.json`?** Só acrescente campos. Tirar ou mudar o sentido de um pede `contract` novo e uma versão do app que o entenda.
- Pacotes de fora ainda não são aceitos.

## Verificar

```sh
python3 -m unittest discover -s tests
python3 scripts/store.py check
node fontes/espaco.mjs --check
```

## Convenções

- Comentários, testes, documentação e commits em **português**, no formato Conventional Commits. Nomes de pacote e resumo em português e inglês.
- Agents de IA assinam os commits com `Co-Authored-By`.
