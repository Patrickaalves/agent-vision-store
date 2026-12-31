---
name: conventional-commits
description: Escreve mensagens de commit no formato Conventional Commits. Use ao criar, revisar ou reescrever um commit, ou ao dar título a um PR que vira commit.
---

# Conventional Commits

Antes de escrever, leia as mensagens recentes do repositório (`git log --oneline -20`) e siga o idioma, os escopos e o tamanho que já estão em
uso. Se o projeto tem regras próprias (um `CONTRIBUTING`, um `commitlint`), elas valem mais que esta skill.

## Formato

```text
tipo(escopo): o que muda, no presente

Por que a mudança existe e o que quem lê o histórico precisa saber.

Refs #123
```

- A primeira linha tem até uns 72 caracteres, sem ponto no fim.
- O escopo é opcional. Use só um que o repositório já use ou o nome da parte que mudou.
- O corpo é opcional. Escreva quando o diff não explica o motivo, e não para repetir o que o diff já mostra.

## Que tipo usar

| Tipo | Quando |
| --- | --- |
| `feat` | quem usa ganha algo que não tinha |
| `fix` | algo que devia funcionar e não funcionava |
| `perf` | a mesma coisa, mais rápida ou com menos recurso |
| `refactor` | o código muda, e o comportamento não |
| `docs`, `test`, `style` | só documentação, só testes, só formatação |
| `build`, `ci`, `chore` | dependências e empacotamento, automação, manutenção |

Na dúvida entre `feat` e `fix`: se a pessoa abriria um bug, é `fix`.

## Quebra de compatibilidade

Marque com `!` depois do tipo e explique no rodapé o que quem atualiza precisa fazer:

```text
feat(api)!: a listagem passa a ser paginada

BREAKING CHANGE: `GET /items` devolve até 50 itens. Siga o campo `next` para ler o resto.
```

## Um commit, uma mudança

Se a primeira linha precisa de "e", provavelmente são dois commits. Separe, desde que cada um funcione sozinho.

Não invente: só cite issue, número ou teste que você viu.
