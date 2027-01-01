# As peças que existem

O índice do que o app oferece a um plugin. Aqui você descobre que a peça existe. O formato exato está na documentação do agent-vision: leia só a
seção de que precisa, na versão do `min_app` do pacote (troque `v0.44.0`).

```sh
curl -fsSL https://raw.githubusercontent.com/pedroluizmossi/agent-vision/v0.44.0/docs/referencia/extensoes.md
```

| Página, em `docs/` | O que tem |
| --- | --- |
| `referencia/extensoes.md` | lugares, blocos, kit, mensagens entre a tela e o app, agenda, arquivos, credenciais |
| `referencia/plugins.md` | o `plugin.toml`, o esquema das configurações, o protocolo, os escopos e os limites |
| `referencia/provedores.md` | ser uma fonte de itens, pull requests ou CI, e chamar um serviço com o login do usuário |
| `referencia/api-rest.md` | as rotas que cada escopo alcança |
| `guias/escrever-um-plugin.md` | o passo a passo e os três SDKs |

## Lugares

O `location` de cada item de `actions`, no `plugin.toml`. A primeira versão de cada um está em `scripts/plugin.py`.

| Lugar | Onde aparece |
| --- | --- |
| `screen` | tela própria. Com `window`, ganha botão na faixa (`side`: `left` ou `right`); com `navigation`, entra no menu do topo |
| `dashboard` | cartão na tela Início |
| `palette` | paleta de comandos |
| `task`, `project`, `file`, `session` | menus de contexto |
| `message` | menu de cada mensagem |
| `chat`, `chat_header` | botão no cabeçalho da conversa, que abre um painel ao lado |
| `chat_banner` | faixa no topo da conversa; some se vazia |
| `composer_toolbar` | botão na barra do campo de envio |
| `composer_chip` | pílula acima do campo de envio; some se vazia |
| `turn_footer` | botão no fim de cada resposta |
| `task_details` | seção na barra **Detalhes** |
| `settings_section` | página em **Configurações → Extensões** |

Ícones: `list_checks`, `notebook`, `timer`, `calendar`, `globe`, `pencil_ruler`, `files`, `git_branch`, `search` e `puzzle`. `badge` mostra um contador.

## Blocos prontos

O que `panel(...)` devolve em `blocks`, sem HTML: `markdown`, `table`, `chart` (barras), `progress`, `tabs`, `search`, `list` (com checkbox, grupos e menu),
`form`, `button`, `delegate` (abre o formulário de tarefa), `compose` (põe um texto no rascunho da conversa) e `mcp_app` (uma tela HTML).

Campos de `form`: texto, `textarea`, `date`, `time`, `select`, `project` e `task`.

## Kit da tela HTML

Componentes, cada um com a tag `ui-<nome>` em volta do elemento nativo: `alert-dialog`, `button`, `checkbox`, `collapsible`, `combobox`, `command`, `dialog`, `field`,
`input`, `label`, `listbox`, `menu`, `number-input`, `popover`, `progress`, `radio`, `resizable`, `scroll-area`, `segmented-control`, `select`, `separator`, `slider`,
`switch`, `tabs`, `textarea`, `toast`, `toggle`, `toolbar`, `tooltip` e `tree`. As partes e os eventos de cada um estão em <https://ui-sdk.dev/web.md>. Ignore lá a parte
de instalar: o app já carrega tudo, e a tela não tem rede.

| Em `av` | Para |
| --- | --- |
| `call(nome, args)` | chamar uma ferramenta do plugin; um erro dela rejeita a promessa |
| `toast(texto, { error })` | avisar |
| `confirm({ title, text, action, danger })` | perguntar antes de agir |
| `ready`, `context` | tema, idioma, modo e `projectId` |
| `on("context" \| "result" \| "input" \| "close", função)` | reagir ao app |
| `message(texto)`, `openLink(url)` | propor um texto para a conversa ou um link |
| `fullscreen(ligar)`, `height(px)`, `showing(id)` | tela cheia, altura do cartão e item à vista |

Exemplo completo: a `ui/tela.html` que o `av plugin new --contributes screen` gera.

**O que o `av` ainda não tem.** Abrir um arquivo no editor, seguir a pasta escolhida nos outros painéis, adicionar projeto e editar espaço de trabalho
só existem como mensagens (`ui/notifications/agent-vision/open-file` e as vizinhas dela em `extensoes.md`). Um aviso, sem `id`, convive com o kit:

```js
parent.postMessage({ jsonrpc: "2.0", method: "ui/notifications/agent-vision/open-file", params: { projectId, path, mode: "view" } }, "*");
```

Não mande outro `ui/initialize`: o kit já se apresenta.

## Permissões

Os `scopes` de `[permissions]`, para o `ctx.get`, `ctx.post`, `ctx.put` e `ctx.delete`:

| Assunto | Escopos |
| --- | --- |
| tarefas | `tasks:read`, `tasks:write` (pode executar código), `tasks:delete`, `worktrees:write`, `events:read` |
| projetos | `projects:read`, `projects:write`, `projects:clone` |
| arquivos | `files:read` (nomes e estado no git), `files:search` (texto), `files:write`, `files:replace` |
| presets | `presets:read`, `presets:write` |
| itens | `work_items:read`, `work_items:write` |
| workflows e uso | `workflows:read`, `workflows:run` (pode executar código), `stats:read` |

`network = true` libera a rede inteira. Para poucos endereços, prefira `ctx.http` ou `ctx.httpsGet`: o usuário libera cada domínio, e no `ctx.http` o plugin nem vê a chave.

## Além da tela

| Preciso de | Use |
| --- | --- |
| reagir ao que acontece nas tarefas | `events = true` e `changes` |
| rodar de tempos em tempos | a agenda, em `notify` (o usuário liga) |
| disparar um bot | `[[contributes.triggers]]` e `ctx.fire` |
| barrar o envio de uma tarefa ou um merge | o gancho `before_submit` ou `before_merge` (o usuário liga) |
| ler um arquivo de um projeto | `ctx.readFile` (o usuário escolhe os arquivos) |
| uma chave de API | `[[secrets]]` no `plugin.toml`: a pessoa a cola no cartão do plugin, e ela chega em `AV_PLUGIN_<NOME>`. Com `[[http]]`, o daemon a põe no pedido do `ctx.http`. Os dois pedem `min_app` `0.45.1`. Nunca nas configurações, que recusam segredo |
| oferecer um modelo ao ditado | a capacidade `speech` em `[provides]` (`min_app` `0.45.1`), como em `packages/gemini-transcribe-plugin` |
| opções do usuário | `settings.schema.json`: `text`, `number`, `boolean`, `select`, `projects` e `labels` |
