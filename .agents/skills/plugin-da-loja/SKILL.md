---
name: plugin-da-loja
description: Tudo o que existe para construir um plugin do agent-vision neste repositório, com a receita de criar, mudar, testar e publicar. Use antes de criar ou mudar qualquer coisa em packages/*-plugin, fontes/plugins ou na tela (HTML, front, interface) de um plugin, e para escolher onde ele aparece no app, que permissão pedir ou que componente usar.
---

# Construir um plugin da loja

O app já entrega componentes, tema, ponte, diálogos, avisos, blocos prontos e 16 lugares para aparecer. **Antes de escrever uma peça, procure-a em
[references/pecas.md](references/pecas.md)**, que lista todas. Escreva à mão só o que não estiver lá, e diga no PR o que faltou.

## 1. Escolha a forma da interface

Pare na primeira que resolve:

1. **Sem tela.** O plugin só dá ferramentas aos agents ou reage a eventos. Exemplo: `packages/ai-memory-plugin`.
2. **Blocos prontos.** Listas, formulários, abas, tabelas e gráficos descritos em JSON, que o app desenha. Exemplo: `packages/todo-plugin/plugin/views.ts`.
3. **Tela HTML com o kit.** Quando os blocos não bastam. O app injeta os componentes `ui-*`, o tema e o objeto `av` em quem tem esta linha no `<head>`:

   ```html
   <meta name="agent-vision-ui" content="1" />
   ```

4. **Tela com build próprio**, só para embutir uma biblioteca pesada. Exemplo: a do Excalidraw, em `fontes/plugins/excalidraw/ui-src`.

**Copie a interface de `search.html` ou de `git.html`, e não a de `explorer.html`.** As duas usam o kit, com a `ui-tree` virtualizada, o menu num ponto da
tela e os campos do painel que o `av` não entrega. A do Git tem também a `ui-resizable` e um desenho próprio dentro das linhas. A do Explorador ainda tem
o seu `toast`, o seu `menu` e a sua ponte com o app: ao mudá-la, não a migre para o kit sem que o pedido seja esse.

## 2. Crie

```sh
mkdir -p packages/notas-plugin
av plugin new notas --lang ts --contributes screen --dir packages/notas-plugin
mv packages/notas-plugin/notas packages/notas-plugin/plugin
rm packages/notas-plugin/plugin/tsconfig.json
```

- `--contributes` aceita `tools`, `events`, `work-items` e `screen`, separados por vírgula. `--lang` aqui é `ts` ou `python`. A loja também aceita um programa próprio, a partir do
  agent-vision 0.45.0: siga o Pesquisar ou o Git (`fontes/plugins/search` e `fontes/plugins/git`) e as regras de `docs/formato.md`.
- O modelo traz a ferramenta de exemplo `contar_tarefas` e o escopo `tasks:read`. Tire os dois se não usar.
- O `tsconfig.json` sai porque o de `fontes/plugins` já confere todos os plugins.
- Faltam o `package.yaml` e a página em `vitrine/notas-plugin/page.yaml`. Os campos estão em `docs/formato.md`, e o `git-plugin` é um bom modelo dos dois.

| O que mudar | Onde |
| --- | --- |
| o que ele pede e onde aparece | `plugin/plugin.toml` |
| os pedidos do app | `plugin/main.ts`, só ligando cada um à lógica |
| as ferramentas | `plugin/tools.ts` |
| a tela | `plugin/ui/<nome>.html`, num arquivo só |
| as opções do usuário | `plugin/settings.schema.json` |
| os testes | `fontes/plugins/<id>/tests/`, fora do pacote |

## 3. Regras que mais pegam

- **A saída padrão é do protocolo.** Use `ctx.info(...)`, nunca `console.log`.
- **O plugin só grava em `data/`**, que também é o diretório de trabalho. Por isso o comando cita `../main.ts`.
- **Sem dependência de npm ou pip.** No sandbox só existem os programas do sistema e a pasta do plugin.
- **A tela não tem rede nem `localStorage` de verdade.** O que precisa durar passa por uma ferramenta e fica em `data/`.
- **Ferramenta que só a tela usa** leva `_meta: { ui: { visibility: ["app"] } }`, para não ocupar o contexto dos agents.
- **Até 8 pedidos à API ao mesmo tempo.** Quem lê muitos projetos precisa de fila, como a de `fontes/plugins/git/src/main.rs`.
- **Cor vem do tema** (`var(--ui-border)`), e tamanho de letra, em `rem`. Confira no claro e no escuro.
- **O texto da tela segue `av.context.locale`**, em português e inglês.
- **Peça o mínimo.** Rede, escopo ou comando novo faz o app pedir aprovação de novo a quem já instalou.
- **O `min_app` acompanha o que você usa.** A conferência cobra isso dos lugares, mas não dos escopos nem do SDK: confira-os na documentação da tag do `min_app`.

## 4. Teste

```sh
av plugin validate packages/notas-plugin/plugin
av plugin check --run packages/notas-plugin/plugin
(cd fontes/plugins && npm ci --ignore-scripts && npx tsc && npm test)
```

O aviso de que a pasta se chama `plugin` é esperado. Teste a lógica chamando a classe das ferramentas, como em `fontes/plugins/explorer/tests`. Um programa próprio é
testado de fora, pelo protocolo, como em `fontes/plugins/git/tests`. Para a tela, `fontes/plugins/telas/tests`
abre o HTML com o app simulado. Quem pede o kit recebe ali o kit de verdade (`fontes/plugins/telas/kit.js`),
como no app.

Para ver no app, siga "Testar no app antes de publicar", em `docs/publicacao.md`. O `av plugin dev` instala no agent-vision de quem está usando o
computador e reinicia o plugin: só rode se a pessoa pedir.

## 5. Entregue

1. Suba a mesma `version` no `package.yaml` e no `plugin.toml`.
2. Conte o que mudou em `vitrine/<id>/page.yaml`, para quem usa.
3. Rode `python3 scripts/store.py lock` e depois a lista **Verificar** do `AGENTS.md`.
4. No PR, siga `.github/pull_request_template.md`: diga que permissões ele pede e por quê, e o que você não conseguiu conferir na tela de verdade.
