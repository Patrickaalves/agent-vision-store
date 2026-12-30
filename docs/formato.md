# Formato

O que entra num pacote e o que o app recebe. Quem confere tudo isto é `scripts/store.py`, e o que não está descrito aqui é recusado.

## O pacote

Uma pasta em `packages/`, com o nome igual ao `id`:

```text
packages/snow-theme/
├── package.yaml
├── theme.json
├── README.md     (opcional)
└── LICENSE       (opcional; obrigatória se a licença dos arquivos pedir)
```

- Só entram arquivos que algum item usa, mais os da lista acima. Link e arquivo oculto são recusados.
- Os nomes têm letras sem acento, números, `.`, `_` e `-`.
- Até 200 arquivos e 20 MiB.

### `package.yaml`

```yaml
schema: agent-vision/package@1
id: snow-theme
version: 1.0.0
name: { pt: Neve, en: Snow }
summary:
  pt: Branco gelado e azul de geleira, com um escuro de noite polar
  en: "Icy white and glacier blue, with a polar night for dark mode"
author: pedroluizmossi
license: MIT
min_app: 0.41.0
items:
  - { type: theme, id: snow, path: theme.json }
```

Todos os campos são obrigatórios.

| Campo | Regra |
| --- | --- |
| `schema` | a versão deste formato |
| `id` | minúsculas, números e hífens, até 40. É único na loja inteira e não muda; termine com o tipo, como `-theme`, para não disputar o nome com outro pacote |
| `version` | três números (`1.0.0`) |
| `name`, `summary` | em português e em inglês, até 40 e 160 caracteres |
| `author` | um usuário do GitHub |
| `license` | `MIT`, `Apache-2.0`, `BSD-2-Clause`, `BSD-3-Clause`, `ISC`, `0BSD`, `CC0-1.0` ou `CC-BY-4.0` |
| `min_app` | a menor versão do agent-vision que entende o pacote |
| `items` | de 1 a 20 itens. O campo `type` diz o tipo, e hoje só existe `theme` |

O YAML não aceita âncora, tag nem campo repetido, e todo valor é lido como texto.

### Tema

O `theme.json` tem dez cores, cada uma com a do modo claro primeiro e a do escuro depois:

```json
{ "colors": { "background": ["oklch(0.968 0.009 240)", "oklch(0.205 0.022 250)"] } }
```

| Cor | Onde aparece |
| --- | --- |
| `background` | o fundo da página |
| `surface` | os blocos e cartões, um tom acima da página |
| `muted` | faixas, campos e itens em destaque leve |
| `foreground`, `muted-foreground` | o texto e o texto secundário |
| `primary`, `primary-foreground` | os botões principais e o texto deles |
| `border`, `input`, `ring` | as divisórias, a borda dos campos e o foco do teclado |

A cor é sempre `oklch(L C H)`, com até quatro casas (duas no matiz) e sem transparência. É o formato do app, e só aceitar números impede que
uma cor vire outra regra de CSS. Cantos, fontes e densidade não fazem parte do tema: são escolhas da pessoa nas Configurações.

O contraste é conferido nos dois modos, sobre `background`, `surface` e `muted`:

| O quê | Mínimo |
| --- | --- |
| Textos, `primary` como texto e o texto do botão principal | 4,5:1 |
| Texto sobre os fundos tingidos com o destaque (5% e 10%) | 4,5:1 |
| Borda dos campos e foco | 3:1 |
| Cores de estado e de marca, que são do app | 3:1 |

As cores do app estão em `rules/app-colors.json`, copiadas do `app/src/index.css` do agent-vision. Se elas mudarem lá, atualize aqui.

## O registro

`catalog.lock.json` guarda, de cada versão, o SHA-256 e o tamanho do arquivo publicado. Ele é gerado por `store.py lock` e só cresce: a CI
recusa mudar ou apagar uma linha. Para tirar um pacote da loja, apague a pasta e deixe a linha.

O `.tar.gz` sai igual em qualquer máquina: sem data nem dono, e com o gzip sem comprimir, porque o resultado da compressão muda com a
versão da biblioteca.

## O `index.json`

O que o app baixa. `store.py build` o monta só com o que está no repositório.

| Campo | O que é |
| --- | --- |
| `contract` | a versão deste formato. O app recusa um número maior que o que conhece |
| `sequence` | cresce a cada publicação. O app recusa um catálogo com número menor que o último que viu |
| `generated_at` | a hora do commit |
| `packages` | os dados de cada pacote, as versões (da mais nova para a mais antiga), com endereço, tamanho e SHA-256, e os itens. Um tema traz as cores, para a loja mostrar a prévia sem baixar nada |
| `revoked` | versões com problema |

Quem lê o índice deve ignorar um campo ou um tipo de item que não conhece. Assim dá para acrescentar algo sem deixar versões antigas do app
sem loja. Uma mudança que não caiba nisso sobe o `contract`.

## Versões revogadas

`revoked.json` é a lista do que não deve mais ser usado:

```json
[{ "id": "snow-theme", "versions": "<1.1.0", "action": "disable", "reason": { "pt": "...", "en": "..." } }]
```

`versions` aceita `*`, `=1.0.0`, `<1.1.0` e `<=1.1.0`. Com `disable` o app desliga o pacote e mostra o motivo; com `warn`, só avisa. Nenhum dos
dois apaga dados.
