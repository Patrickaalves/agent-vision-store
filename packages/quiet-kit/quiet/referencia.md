# Quiet — referência completa

Mapa do que o `quiet` e o app Quiet fazem, para não redescobrir a cada tarefa. A fonte da verdade é a versão
instalada: `quiet guide --compact` (regras curtas), `quiet guide` (guia completo), `quiet help <comando>` (detalhe).
Repositório: https://github.com/s1dashu/quiet-md. Guia completa também via MCP: `quiet` com `["skill"]`.

## Como chamar

- **MCP** (quando a tarefa recebe as ferramentas `quiet__*`): `quiet__quiet` = um comando do CLI
  (`{"args": ["outline", "notas"]}`, `["help"]`, `["skill"]`); `quiet__quiet_run` = script JS sobre `lib`;
  `search_notes` = busca por palavras entre documentos; `open_quiet` / `open_in_quiet` = mostrar no app (só leitura
  quando o preset marca).
- **CLI**: `quiet` se estiver no PATH (o instalador do Windows e o Homebrew o põem lá; no Linux é o link
  `bin/quiet`). Senão, o programa que vem com o app: no Windows, `%LOCALAPPDATA%\Programs\Quiet\quiet.exe` (do lado
  está `quiet_md.exe`, que é o app; `quiet_md.exe --cli ...` é o servidor MCP); no macOS,
  `/Applications/Quiet.app/Contents/MacOS/quiet`; no Linux, `bin/quiet` do pacote ou um link para o AppImage.
  `quiet version` confirma.
- O CLI e o app editam os mesmos arquivos; o app acha as mudanças e o agente nunca toca `.quiet/`.

## Como endereçar (vale para tudo)

- **Documento**: pelo caminho (`projeto_anotacao/teste-fluxo/fix-total-carrinho/notas`, extensão e última `/`
  opcionais), por um título único, ou por id. `quiet ls --paths` / `--json` imprime cada caminho pronto.
  Pasta que tem documento de mesmo nome: o documento é o caminho da pasta.
- **Bloco**: pelo **ref** que `outline`, `blocks` e `find` imprimem (`#3~k7f2`); também `#3.2` (posição), texto de
  título (`'## Resumo'`) ou `#REF` como argumento seguinte. `--section` pega o título e a seção inteira;
  `--no-heading` sem o título; `--end-of HEADING` põe no fim da seção.
- **Ref se confere**: se o documento mudou e o bloco andou, ele é achado; se o bloco mudou ou sumiu → `stale_ref`
  (releia). Cada leitura imprime a **rev** do documento; `--expect-rev REV` numa escrita falha com `stale_rev`.
- **No `quiet run`**: cada bloco tem `id` (`b17`) estável durante o script; bloco de célula de tabela vem com
  `table`/`row`/`col` no lugar de `ref`/`id`.
- **Tipos de arquivo**: `.xml` (documento DocxXML, o rico), `.md` (Markdown editável e com bloco), `.excalidraw`
  (board), `.sqlite` (database). Markdown aceita `[[...]]` para mencionar outro documento (links e backlinks).

## Erros e garantias

- Saída: `saved ... rev A → B` (ou `"committed": true` no `--json`). Exit: 0 ok, 2 uso, 3 não achou / ref inválida ou
  velha, 4 stale rev / mudou no disco, 1 outro. Erro sai como `error[code]: ...` com `hint:`.
- `stale_ref`, `stale_rev`, `conflict`: o documento mudou desde a leitura (o usuário pode estar digitando). Releia e
  refaça; nunca force. `bad_ref`/`ambiguous_ref` listam os títulos e refs vizinhos.
- Histórico: toda escrita guarda a versão anterior (20 por padrão, até 30). `quiet history DOC`, `quiet restore DOC 1`,
  `quiet history save|label|delete|copy`, `quiet log` (por quem/dispositivo), `quiet show`, `quiet diff`, `quiet blame`,
  `quiet revert`.
- Lixeira: `rm` vai para a lixeira (`quiet trash`, `untrash NAME`, `trash purge|empty`).
- Escrita que não mudaria nada falha (`no_match`, `no_change`). Toda escrita aceita `--dry-run` e `--expect-rev`.
- `quiet check`: links quebrados, arquivos ilegíveis, assets sem uso. `quiet assets [clean]`: imagens/arquivos órfãos.

## Comandos por categoria

**Ler / buscar**
`ls [FOLDER] [-r] [--kind doc|md|board|table|folder] [--sort ...] [--paths]` · `find WORDS… [--title] [--exact]
[--in FOLDER] [--limit N]` · `outline DOC` · `read DOC[#REF] [--section|--no-heading] [--as md|text|xml|json]
[--max-chars N]` · `blocks DOC[#REF] [--section] [--kind K] [--grep TEXT] [--done|--undone]` · `links DOC` ·
`path ITEM [--relative]` · `info ITEM` · `check`

**Escrever (blocos e documentos)**
`new TITLE [--in FOLDER | --child-of DOC] [--md TEXT|- | --md-file PATH] [--kind doc|md|board|table]
[--fields A,B,… | --csv TEXT|-] [--open]` · `new TITLE --template NAME [--in FOLDER]` (substitui `{{date}} {{time}}
{{weekday}} {{title}}`, também `{{date:YYYY/MM/DD}}`, `{{time:HH:mm}}`) · `mkdir NAME [--in FOLDER]` ·
`insert DOC [--after|--before|--into|--end-of REF | --start | --end] --md ...` · `replace DOC#REF [--section] --md ...` ·
`delete DOC#REF [--section]` · `move DOC#REF --after|--before|--into|--end-of REF [--section]` ·
`set DOC#REF [--text TEXT] [--done|--undone] [--kind K] [--align A] [--bg C] [--color C] [--highlight C]
[--wrap|--nowrap COLS] [--seq-auto|--no-seq-auto]` · `replace-text DOC FIND WITH [--regex]` · `tidy-spacing DOC`

**Organizar**
`rename ITEM TITLE` · `rm ITEM…` (lixeira) · `mv ITEM… FOLDER | --before|--after ITEM | --start | --end` ·
`duplicate ITEM [TITLE]` · `pin|unpin ITEM…` · `lock|unlock ITEM…` · `props DOC [--icon EMOJI|none] [--cover
FILE|none] [--width standard|wide|full] [--reading on|off] [--refs on|off] ...` · `convert DOC --to md|doc [--force]` ·
`export DOC --to FILE.md|FILE.svg [--all] [--force]` · `export --git DEST [--in FOLDER]` · `import PATH… [--in
FOLDER]` (Obsidian, Logseq, SiYuan, Markdown, etc.) · `templates [--in FOLDER]` · `template save ITEM` ·
`folders [ls|add PATH [--force]|remove NAME|PATH|KEY|rename OLD NEW|order NAME|KEY]` · `settings [--trash-days N]
[--history-limit N] [--pictures beside|top]`

**Histórico e versões**
`history DOC [VERSION]` · `history save|label|delete|copy DOC …` · `restore DOC VERSION` · `restore PATH --at TIME` ·
`log [PATH] [--by WHO] [--since T]` · `show CHANGE [PATH]` · `diff [PATH] [FROM [TO]]` · `blame DOC` ·
`revert CHANGE | --batch ID` · `trash [purge NAME…|empty]` · `untrash NAME…`

**Database (`.sqlite` / kind `table`)**
`table DOC[#REF] [--view V] [--where 'F OP V']…` (ler linhas) · `table add|update|delete|import|…` · `table
field|view|new|rename|remove …` (esquema: campos select, data, número, fórmula, lookup, link; views com filtro,
ordenação, grupo, estatísticas). Via script: `doc.table(...)`, `addRows`, `updateRow`, `updateWhere`,
`deleteRows`, `deleteWhere`, `importRows`, `addField`, `changeField`, `deleteFields`, `views`, `addView`, `setView`,
`duplicateRows`, `moveRows`, `addTable`, `renameTable`, `removeTable`.

**Board / diagrama (`.excalidraw`) — e anexar na nota**
Um board é um documento da biblioteca (`<nome>.excalidraw`) ou um bloco de quadro dentro de uma nota.
- **Onde fica**: na anotação de projeto, board/diagrama vai dentro de `evidencias/` (ou pasta separada própria), não
  solto na pasta do trabalho ao lado de README/notas/especificacao.
- **Criar e desenhar pelo Quiet** (testado): `quiet new "diagrama" --kind board --in "<pasta>/evidencias"` · `quiet board add
  "<pasta>/evidencias/diagrama" --elements '<JSON>'` (skeletons Excalidraw: `{"type":"rectangle","id":"a","x":0,"y":0,
  "label":{"text":"App"}}`, `{"type":"text","text":"…","x":…,"y":…}`, `{"type":"arrow","start":{"id":"a"},
  "end":{"id":"b"}}` — sem x/y, presa às duas; também `ellipse`, `diamond`, `line`, `frame`, `strokeColor`,
  `backgroundColor`; `--replace` limpa antes) · `quiet board …` lista elementos e bounds (`--full`: cena inteira) ·
  `quiet board set DOC ID… --x/--y/--stroke/--fill/--opacity/--link` · `duplicate|front|back|forward|backward|
  group|ungroup|lock|unlock|align|distribute|flip` · `rm DOC ID…`.
- **Ver**: `quiet render "<pasta>/evidencias/diagrama" --png [--out FILE.png] [--theme dark] [--width N]` (PNG fora da
  janela; aceita `--region X,Y,W,H`, `--elements ID,…`, `--frame NOME`) · `quiet export "<pasta>/evidencias/diagrama"
  --to FILE.svg` (ou `.excalidraw`) · `quiet open "<pasta>/evidencias/diagrama"` (abre no app).
- **Anexar na nota** (o jeito que funciona pelo CLI): renderize o board em PNG e insira como imagem —
  `quiet render "<pasta>/evidencias/diagrama" --png --out diag.png` e depois
  `quiet insert "<pasta>/notas" --end --md '![Diagrama](diag.png)'` (a imagem é copiada para `<doc>.assets/` e vira
  bloco `image`); e/ou cite `[[<pasta>/evidencias/diagrama]]` (vira menção clicável, com backlink; ao mover o board,
  o Quiet reescreve o caminho da menção sozinho). **Não funciona** pelo
  CLI: `![alt](diagrama.excalidraw)` (vira imagem com caminho errado) nem `![[diagrama]]` (fica texto literal);
  board-block dentro da nota só pelo app (Insert ▸ quadro). Via script: `doc.board()`, `addToBoard`,
  `removeFromBoard`, `boardAction(...)`, `setOnBoard` (x, y, stroke, fill, opacity, link).
- **Plugin Excalidraw do agent-vision (Quadro)** — o plugin oficial `excalidraw` da loja guarda os quadros em
  `<pasta de dados do agent-vision>/plugins/excalidraw/data/boards/<id>.excalidraw`. Ferramentas MCP para agents:
  `list_boards` · `get_board` (`ids`, `full`) · `create_board` (`title`, `elements`) · `update_board` (`add`,
  `update` por id, `remove`) · `add_image` (arquivo da pasta da tarefa, ≤4 MB) · `duplicate_board` · `rename_board` ·
  `reorder_boards` · `delete_board` · `get_board_image` (PNG do quadro aberto no app, para conferir
  sobreposição/alinhamento). Esquema dos elementos difere do Quiet: `text` é rótulo/texto, setas presas por
  `from`/`to` (ou `null`), `frame` com `children`/`name`, `groupIds`, `strokeStyle`, `fillStyle`, `fontSize`,
  `strokeWidth`, `endArrowhead`/`startArrowhead`, `points` (freedraw). As ferramentas chegam às tarefas cujo preset
  as marca em **Agents → Ferramentas de plugins** (nome no padrão `<id>__<ferramenta>`, ex.:
  `excalidraw__create_board`) e a passos de workflow (`tool: excalidraw__create_board`); sem isso, use o board do
  Quiet acima. Para levar o desenho do plugin para o Quiet, obtenha o PNG do quadro (`get_board_image` ou abra o
  `.excalidraw` no Quiet e `quiet render`) e embuta como imagem, como acima.

**Comentários (评论 / 批注)**
`comments [DOC] [--in FOLDER] [--status open|solved|all]` · `comment DOC#REF TEXT [--quote PHRASE] [--author NAME]` ·
`comment DOC --page TEXT` · `comment reply|edit|react|solve|reopen|delete DOC ID …`. Sempre `--author <nome>`.
Via script: `doc.comments()`, `lib.comments(folder)`, `doc.comment(...)`, `reply`, `solve`, `reopen`,
`deleteComment`.

**Render e app**
`render DOC[#REF] --png [--out FILE] [--width N] [--scale N] [--theme light|dark] [--section]` (confere tabela,
equação, Mermaid, board; nada aparece na tela) · `open DOC[#REF] | --folder F | --trash [--focus]` · `window
front|fullscreen [--exit]|center|size WxH|move X,Y|maximize|minimize|status [--json]` (precisa do app aberto,
menos `front`).

**Scripts e lote**
`run [FILE|-] [-e CODE] [--timeout S] [--dry-run]` — JavaScript sobre `lib`, **uma transação** (se lançar, nada é
escrito; 60 s; sem filesystem/rede/processos; top-level await e return; retorno é impresso) · `call OP [JSON]` (uma
operação qualquer) · `batch [JSON|-]` (lista de operações como um commit). Em script, `print`/`console.log` viram
JSON; erros de `lib` têm `code` e `hint`.

**`lib` (principais)**
`lib.ls(folder?, {recursive, kind})` · `lib.find(words, {folder, limit})` · `lib.doc(path, {rev})` (→ Doc; `doc.path`,
`title`, `kind`, `rev`, `block_count`) · `lib.create(title, {folder, md, kind, fields, csv})` · `lib.mkdir` ·
`lib.rename`, `lib.move`, `lib.remove`, `lib.pin`, `lib.duplicate` (aplicados no fim do script) · `lib.info` ·
`lib.comments`, `lib.trash`, `lib.untrash`, `lib.purge`, `lib.check`, `lib.call(op, args)`.
Doc: `outline`, `blocks`, `block`, `section`, `markdown`, `text`, `insert`, `append`, `prepend`, `replace`, `remove`,
`move`, `setText`, `setDone`, `setKind`, `rename`, `moveTo`, `trash`, `duplicate`, `pin`, `style`,
`replaceText(find, with, {regex})`, `tidySpacing`, `info`, `props`, `convert`, `links`, `history`, `restore`,
`saveVersion`, `labelVersion`, `deleteVersions`, `copyVersion`, `comments`/`comment`/`reply`/`solve`/`reopen`,
`table`… e `board`… (acima).

**Nuvem e integrações**
`sync login|logout|status|check|devices|on FOLDER|off|now|conflicts|resolve|list-remote|clone|history|restore|export|
deploy|connect|server|pair|rotate-key|upgrade-server|space|mirror` · `feishu login|logout|whoami|status|spaces|tree|
link|unlink|sync|pull|open` · `telemetry on|off|status`.

**Guia**
`guide [--compact]` (alias `skill`) · `guide import [--in FOLDER]` · `help COMMAND` · `version`.

## Recursos do app que o agente encontra nos arquivos

- **Documento `.xml`** (DocxXML, formato do Feishu/Lark): títulos, listas, to-dos, citações, callouts, colunas,
  tabelas com células mescladas, código, matemática LaTeX, imagens, arquivos e capas; menciona notas com `[[...]]`
  (links e backlinks); settings do documento: `icon`, `cover`, `width`, `reading`, `refs`, `outline`, `infoRow`.
- **Markdown `.md`**: editável no app e pelo agente (o `quiet` mantém válido); é o formato das anotações de projeto
  e o que ferramentas fora do Quiet leem.
- **Database `.sqlite`**: registros com campos select, data, número, fórmula, lookup e link; views filtradas,
  ordenadas, agrupadas; célula da coluna Notas é uma nota de verdade.
- **Board `.excalidraw`**: quadro branco com formas, setas presas, freehand, texto, post-its, frames, imagens.
- **Pastas**: pastas de verdade no disco; a página da pasta mostra subpastas como pilhas de cartões; card-note
  folder (notas rápidas como cartões), galeria de imagens, capa/cor; ordenação própria; pin no topo; busca em
  títulos e linhas; lixeira com prazo; PDFs, código e outros arquivos listados (mais de 200 extensões).
- **App**: `quiet open`/`window` dirigem a janela; Settings › Agent instala o comando `quiet` e dá a linha do MCP.

## Regras de ouro

1. Pelo `quiet`, nunca gravando arquivo da biblioteca; `.quiet/` intocada.
2. Ler antes de escrever; preferir acrescentar a reescrever; apagar/mover/reescrever seção só com pedido.
3. `--dry-run` em mudança grande ou não pedida claramente; mostrar o diff quando for o caso.
4. `--expect-rev` quando a escrita não pode correr atrás de outra edição; em `stale_*`/`conflict`, reler e refazer.
5. Doc colocada pelo usuário: em dúvida sobre onde salvar, pergunte ou ponha ao lado dos documentos irmãos e diga
   onde ficou. Dizer ao final o que mudou: caminhos e o que foi acrescentado/mudado.
6. Erro seu: `quiet history` + `quiet restore`. Nunca edite `.quiet/`.
7. Guia da versão instalada manda mais que esta referência: `quiet guide` / `quiet help X`.


## Estilo e formatação (documento Quiet `.xml`)

Página `.md` não guarda cor, alinhamento, numeração nem ícone/capa (`bad_kind`); para estilo, use documento Quiet
(`quiet new TITLE` sem `--kind`, ou `--kind doc`; no disco `<TITLE>.xml`). Tudo entra pelo Markdown dos comandos
(`--md`, `--md-file`) e vira bloco do Quiet.

**Markdown → blocos**: `#`…`######` títulos · `-` lista · `1.` ordenada · `- [ ]`/`- [x]` tarefa · `>` citação ·
`> [!note] Título` + linhas `> corpo` callout · `---` divisor `divider` · tabelas `| a | b |` · blocos de código
```` ``` ```` · **negrito**, *itálico*, ~~riscado~~, `` `código` `` · `[[caminho ou título]]` menção a outro
documento (vira link clicável com backlinks; em `read --as md` sai como `[[caminho]]`; se ambíguo, use o caminho
completo ou `[[id]]`).

**Tipos de callout**: `[!note]` azul · `[!info]` azul-claro · `[!tip]` verde-claro · `[!success]` verde ·
`[!warning]` amarelo · `[!danger]` vermelho · `[!important]` roxo. Outra tag vira citação comum.

**Blocos** (`kind`): `text`, `h1`…`h9`, `bullet`, `ordered`, `todo`, `code`, `quote`, `callout`, `divider`, `image`,
`table`, `grid`, `column`, `file`, `board`, `datatable`, `countdown`, `subpages`, `raw:TAG` (verbatim).
Criar cada um: `text`…`code`, `callout` e `divider` pelas regras de Markdown acima; `image` pelo `![alt](arquivo)`;
`table` pelas tabelas GFM e por `--kind table`; `board` por `--kind board`; `datatable` por `--kind table` (arquivo
`.sqlite`). Os demais (`grid`, `column`, `file`, `subpages`, `countdown`, `raw:TAG`) só se criam no app (Insert ▸
colunas/arquivo, Turn into…): o CLI lê e mostra em `blocks`/`read --as xml`, não tem opção para os criar.

**Matemática (LaTeX)**: no texto, inline `$a^2 + b^2 = c^2$` e em bloco `$$E = mc^2$$` — o Quiet desenha a fórmula
(`quiet render` confirma). ```` ```math ```` NÃO funciona (fica texto com as crases).

**Linguagem do bloco de código** (cerca ```` ```lang ````): o Quiet normaliza pelo nome (o app mostra o nome bonito)
e só realça as linguagens que conhece; uma tag desconhecida fica gravada como veio e o bloco sai sem cor (testado:
`bat` sem realce; `shell`/`powershell` com realce). Sempre declare a linguagem certa. Mapa testado (entrada → gravado):
`bash`/`sh`/`zsh` → Bash · `shell` → Shell · `powershell`/`ps1` → PowerShell · `js`/`javascript`/`jsx` → JavaScript ·
`ts`/`typescript`/`tsx` → TypeScript · `rust` → Rust · `python`/`py` → Python · `java` → Java · `kotlin` → Kotlin ·
`go`/`golang` → Go · `c` → C · `cpp`/`c++` → C++ · `cs`/`csharp`/`c#` → C# · `sql` → SQL · `html` → HTML ·
`css` → CSS · `xml` → XML · `json` → JSON · `yaml`/`yml` → YAML · `toml`/`ini` → TOML · `markdown`/`md` → Markdown ·
`mermaid` → Mermaid · `latex`/`tex` → LaTeX · `diff` → Diff · `swift` → Swift · `r` → R · `php`, `ruby`, `perl`,
`lua` → PHP/Ruby/Perl/Lua · `vb`/`visualbasic` → Visual Basic · `vbscript`/`vbs` → VBScript · `makefile` → Makefile ·
`cmake` → CMake · `dockerfile` → Dockerfile · `text`/`plain`/`txt` → Plain Text (sem cor).
**Não existem** (ficam sem realce): `bat`, `batch`, `cmd`, `dos`, `console`, `env`, `gitignore` — para `.bat`/`.cmd`
use `shell`. `quiet set` não tem `--lang`: para trocar a linguagem, substitua o bloco inteiro com
`quiet replace "<doc>#REF" --md-file <arquivo>` usando a cerca com a linguagem certa (o diff sai em `--dry-run`).

**Cores e estilo de bloco** — `quiet set DOC#REF [--kind …] [--text …] [--done|--undone] [--seq-auto|--no-seq-auto]
[--align left|center|right] [--bg COR] [--color COR] [--highlight COR] [--wrap COLS|--nowrap COLS]`:
- `--bg`/`--highlight`: `light-gray red orange yellow green blue purple light-blue light-green …, medium-gray, gray,
  none` (enche o fundo do bloco ou o realce do texto) · `--color`: `gray red orange yellow green blue purple` ·
  `--align`: alinhamento · `--seq-auto` numera o título (1. 2. 3. …; só títulos) · `--nowrap 2,3`/`--wrap all` nas
  colunas de tabela (corte com reticências x quebra).
- Exemplo: `quiet set "<doc>#5" --bg light-blue` (um trecho-chave) ou `--highlight yellow --color green` (um
  resultado). Só o bloco inteiro; cor de uma palavra dentro de um bloco não tem parâmetro (edite pelo app ou troque
  o bloco inteiro).
- `quiet run` / `doc.style(ref, {align, bg, color, highlight})` faz o mesmo em lote.

**Documento** — `quiet props DOC [--icon EMOJI|none] [--cover ARQUIVO|none] [--cover-x N] [--cover-y N]
[--width standard|wide|full] [--reading on|off] [--refs on|off] [--outline on|off] [--info-row off|created,modified]`:
- `--icon` EMOJI (ou `none` para tirar); nas anotações: 📌 README, 📝 notas, 📋 especificação.
- **Capa**: `--cover <arquivo png/jpg/gif/webp/bmp>` copia a imagem para `<doc>.assets/` e vira capa; `--cover-x` /
  `--cover-y` (de -1 a 1) posicionam o corte; `--cover none` tira. Capa é só de documento `.xml` (página `.md`
  não tem). Capas prontas do catálogo do app só se escolhem no app.
- `--width`: largura da página (`wide` para tabelas largas) · `--reading on` modo leitura · `--refs on` lista de
  referências · `--outline on` sumário fixado no topo · `--info-row off|created,modified` linha de informações
  abaixo do título.
- `--set K=V`, `--add`, `--remove`, `--rename OLD=NEW`, `--unset`, `--type K=text|list|number|checkbox|date|datetime`,
  `--yaml` editam as propriedades (front matter do `.md`; `<properties>` do `.xml`).

**Imagens e anexos**: `![alt](arquivo)` em `new`/`insert`/`replace` copia a imagem (mesmo fora da biblioteca) para
`<doc>.assets/` e cria um bloco `image`; não há parâmetro de tamanho no CLI (no app dá para redimensionar). Arquivos
em `evidencias/` continuam onde estão: citados como texto ou embutidos. `quiet assets` lista imagens/arquivos órfãos,
`quiet assets clean` tira. Anexar `file` só pelo app. Diagrama Excalidraw anexado à nota: ver "Board / diagrama"
acima (render PNG + `![…](png)`, e menção `[[pasta/diagrama]]`).
 
**Conferir**: `quiet render DOC[#REF] --png [--theme dark] [--width N] [--section]` desenha sem abrir janela (confere
tabela, callout, fórmula, capa, board); `quiet open DOC` mostra no app; `quiet links DOC` lista menções que saem e
que entram (backlinks); `quiet check` aponta links quebrados e arquivos ilegíveis.

**Só no app** (o CLI não faz): exportar PDF/imprimir, escolher capa do catálogo, desfazer do histórico de ações da
janela, preferências de visão da pasta (lista/grade), busca com ir para a próxima ocorrência, modo foco/typewriter,
escolher tema/fonte/idioma.
