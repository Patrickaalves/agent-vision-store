---
name: quiet
description: Lê, busca, edita, estiliza e organiza a biblioteca de notas Quiet do usuário (documentos, notas Markdown, quadros Excalidraw, bases de dados) pelo `quiet` ou pelas ferramentas MCP dele, e ensina a ligar o MCP do Quiet ao agent-vision. Use quando a tarefa tocar nas notas do usuário (Quiet, 笔记, biblioteca, 文档库, 数据库, 周报, 画板, 评论, diagrama, anotação de projeto) e antes de criar, mudar ou anexar qualquer coisa na biblioteca.
---

# Quiet: as notas do usuário

O Quiet guarda as notas como arquivos comuns, nas pastas que a pessoa abriu no app Quiet: documentos `.xml`
(DocxXML), notas `.md`, quadros `.excalidraw` e bases de dados `.sqlite`. A pessoa edita no app; você trabalha nos
mesmos arquivos pelo `quiet`, que mantém a estrutura válida, conserta links quando um documento anda, guarda cada
versão e recusa sobrescrever o que mudou desde a sua leitura.

**Sempre pelo `quiet`, nunca gravando os arquivos da biblioteca por fora; nunca toque na pasta `.quiet/`.**

## 1. O `quiet` está aqui?

Rode `quiet version`. Se não achar, ele vem com o app Quiet:

- **Windows**: o instalador põe `quiet.exe` no PATH (abra um terminal novo); senão fica ao lado de `quiet_md.exe`
  em `%LOCALAPPDATA%\Programs\Quiet\quiet.exe`.
- **macOS**: `/Applications/Quiet.app/Contents/MacOS/quiet` (ou `~/Applications`); o app tem em
  **Configurações › Agent › Instalar o comando** (liga em `~/.local/bin`), e o Homebrew também o põe no PATH.
- **Linux**: `bin/quiet` no pacote; o AppImage se chama `quiet` por um link (ex.: `~/.local/bin/quiet`).

Sem Quiet, ou um app sem `quiet`: pedir para baixar a versão atual em https://quiet.md e abrir uma vez.
Depois `quiet ls` lista as pastas que o app tem abertas — está tudo ligado.

## 2. Ligar o Quiet ao agent-vision (MCP)

O Quiet tem um servidor MCP próprio, por **stdio** (`quiet mcp` ou `quiet mcp --app`, que ainda abre o painel do
Quiet ao lado da conversa). No agent-vision, o cadastro é manual, uma vez:

1. **Configurações → Conexões → Nova conexão**.
2. **Nome**: `quiet` (vira o prefixo das ferramentas: `quiet__quiet`, …).
3. **Transporte**: **Comando (stdio)**.
4. **Comando**: `quiet mcp --app` se o `quiet` está no PATH; senão o caminho com aspas, como
   `"C:\Users\<você>\AppData\Local\Programs\Quiet\quiet.exe" mcp --app` (ou o caminho do macOS/Linux).
5. **Onde vale**: marque **Toda tarefa** (qualquer preset/projeto recebe) e/ou **Terminal** (as sessões
   `claude`, `codex`, `omp` ligadas ao agent-vision recebem pelo `av mcp`).
6. **Testar**: devem aparecer 5 ferramentas — `quiet` e `quiet_run` (escrita), `open_quiet`, `open_in_quiet` e
   `search_notes` (leitura). **Salvar**.

Conferir pela CLI: `av connections` mostra a `quiet`, `av connections test quiet` lista as ferramentas e
`av mcp status` mostra o que uma sessão de terminal recebe. Para uma tarefa específica, marque a conexão no preset ou
no projeto.

Isso não vem pronto num plugin da loja: plugin de fora só pode sugerir servidor HTTP, e o MCP do Quiet é stdio
local; por isso o cadastro é pelas telas acima (a skill só precisa rodar `quiet` direto se a conexão não existir).

**Ferramentas que chegam ao agent**: `quiet__quiet` roda **um** comando do CLI (`{"args": ["outline", "notas"]}`,
`["help"]`, `["skill"]`); `quiet__quiet_run` roda um script JS sobre `lib` (uma transação); `search_notes` busca por
palavras; `open_quiet`/`open_in_quiet` só mostram no app. Sem as ferramentas, use o CLI direto.

## 3. O guia da versão instalada

- `quiet guide --compact` — guia curto e regras de segurança (comece por ele);
- `quiet guide` (alias `quiet skill`) — guia completo; `quiet help <comando>` — detalhe de um comando;
- esta skill traz `referencia.md` ao lado, com o mapa completo (comandos por categoria, API de script, estilo,
  diagramas, bases de dados, quadros, comentários, histórico, erros);
- fonte: https://github.com/s1dashu/quiet-md.

## 4. Como endereçar

- **Documento**: pelo caminho (`projeto_anotacao/agent-vision/2027-01_janeiro/001_fix/notas`, extensão e última `/`
  opcionais), por um título único ou por id. `quiet ls --paths` / `--json` imprime os caminhos prontos.
- **Bloco**: pelo **ref** que `outline`, `blocks` e `find` imprimem (`#3~k7f2`); também `#3.2`, o texto do título
  (`'## Resumo'`) ou o ref como argumento seguinte. `--section` pega a seção inteira; `--end-of HEADING` põe no fim
  da seção.
- **Ref se confere**: se o documento mudou e o bloco andou, acha; se o bloco mudou ou sumiu → `stale_ref` (releia).
  Cada leitura imprime a **rev**; `--expect-rev REV` numa escrita falha com `stale_rev`.
- **Menção**: `[[caminho ou título]]` liga a outro documento (backlinks; numa leitura `--as md` sai como
  `[[caminho]]`). Se o nome for ambíguo, use o caminho completo ou `[[id]]`.
- **No `quiet run`**: todo bloco tem `id` (`b17`) estável durante o script.

## 5. Estilo e formatação (documento Quiet `.xml`)

Página `.md` não guarda cor, alinhamento, numeração nem ícone/capa (`bad_kind`). Para estilizar, use documento Quiet
(`quiet new TITLE` sem `--kind`) — tudo entra pelo Markdown dos comandos (`--md`, `--md-file`) e vira bloco.

- **Callout**: `> [!note] Título` + linhas `> corpo` — tipos `[!note]`, `[!info]`, `[!tip]`, `[!success]`,
  `[!warning]`, `[!danger]`, `[!important]`, cada um com ícone e cor.
- **Outros blocos pelo Markdown**: `#`…`######`, `-`, `1.`, `- [ ]`/`- [x]`, `>`, `---` (divisor), tabelas,
  código, **negrito**, *itálico*, ~~riscado~~, `` `código` ``, `![alt](imagem.png)` (copia para `<doc>.assets/`),
  links, menções.
- **Matemática**: `$a^2+b^2=c^2$` inline e `$$E=mc^2$$` em bloco; ```` ```math ```` NÃO funciona (vira texto).
- **Linguagem do bloco de código**: sempre declare a certa; o Quiet só realça as que conhece (`bash`/`sh`/`zsh` →
  Bash, `shell`, `powershell`, `js`/`javascript` → JavaScript, `ts`, `rust`, `python`/`py`, `java`, `kotlin`, `go`,
  `c`/`cpp`/`c#`, `sql`, `html`, `css`, `xml`, `json`, `yaml`/`yml`, `toml`/`ini`, `markdown`/`md`, `mermaid`,
  `latex`/`tex`, `diff`, `swift`, `r`, `php`, `ruby`, `perl`, `lua`, `vb`/`vbs`, `makefile`, `cmake`, `dockerfile`;
  `text`/`plain` = Plain Text). **`bat`, `batch`, `cmd`, `dos`, `console` NÃO existem** (ficam sem realce): para
  `.bat`/`.cmd` use `shell`. `quiet set` não tem `--lang`: para corrigir, troque o bloco com `quiet replace`.
- **Cores e alinhamento de bloco**: `quiet set DOC#REF --bg COR`, `--color COR`, `--highlight COR` (fundos: light-gray,
  red, orange, yellow, green, blue, purple, light-blue, light-green, medium-gray, gray; `none` limpa), `--align`,
  `--seq-auto` (numerar título), `--nowrap 2,3` (tabela). Só o bloco inteiro: cor de uma palavra não tem parâmetro.
- **Documento**: `quiet props DOC --icon EMOJI|none --cover ARQUIVO|none --cover-x N --cover-y N
  --width standard|wide|full --reading on|off --refs on|off --outline on|off --info-row off|created,modified`;
  `--set K=V`/`--add`/`--remove`/`--type`/`--yaml` editam as propriedades. Capa é só de documento `.xml`.
- **Ver**: `quiet render DOC[#REF] --png` (desenha sem abrir janela), `quiet open DOC` (mostra no app, sem roubar
  o teclado; `--focus` só se a pessoa pedir).

Mapa completo (comandos por categoria, API `lib` do `quiet run`, bases de dados, quadros, comentários, histórico,
templates, scripts, sync/Feishu, erros): arquivo `referencia.md`, ao lado desta skill.

## 6. Regras de ouro

- Pelo `quiet`, nunca gravando arquivo da biblioteca; `.quiet/` intocada.
- Leia antes de escrever (`quiet outline`, depois só as seções); prefira acrescentar a reescrever; apagar, mover,
  renomear ou reescrever seção só com pedido.
- Escrita só conta quando o `quiet` imprime `saved ... rev A → B` (ou `"committed": true`). Num `--dry-run` precede
  mudanças grandes e mostre o diff quando não for claramente o pedido.
- `stale_ref`, `stale_rev` ou `conflict`: a pessoa (ou o app) mexeu no documento — releia e refaça; nunca force.
- Comentários e respostas: `--author <seu nome>` (Claude, Codex, Oh My Pi…).
- Erro seu: `quiet history DOC` e `quiet restore DOC <versão>`.
- Diga no fim o que mudou: os caminhos e o que foi acrescentado ou alterado.
