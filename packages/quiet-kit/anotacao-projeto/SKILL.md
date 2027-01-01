---
name: anotacao-projeto
description: Registra o que foi começado e concluído em cada projeto e branch na pasta projeto_anotacao (biblioteca Quiet), e lê esses registros para dizer o que foi mexido num período. Use ao começar e ao terminar qualquer trabalho num projeto, e para montar relatório de atividades.
---

# Anotações dos projetos

A memória do que foi feito em cada projeto fica numa biblioteca Quiet chamada `projeto_anotacao`, aberta no app Quiet
e fora dos repositórios. Se o usuário já tem uma aberta, use-a (`quiet ls` mostra as pastas abertas). Se ainda não
existe, pergunte onde criar (sugestão: `~/Documents/desenvolvimento/projeto_anotacao`) e abra no Quiet com
`quiet folders add "<pasta>"`. Todos os caminhos abaixo começam na pasta de cima (`projeto_anotacao/...`).

Escreva e leia sempre pelo `quiet` (nunca gravando o arquivo por fora): ele valida a estrutura, guarda versões e
recusa sobrescrever uma mudança feita desde a sua leitura. Se o `quiet` não está no PATH, use o programa que vem com
o app (skill `quiet`, seção 1) ou as ferramentas `quiet__*` da conexão MCP (a skill `quiet` ensina a ligar).

## Estrutura padrão

```
projeto_anotacao/
  Templates/anotacao/       template do Quiet: README.xml + notas.xml ({{date}} {{time}}; «...» a trocar)
  <projeto>/
    2027-01_janeiro/        pasta do mês (AAAA-MM_nome do mês, em minúsculas, sem acento)
      001_<branch>/
        README.xml              índice e estado atual; o que um humano lê primeiro (ícone 📌)
        notas.xml               o arquivo geral: tudo do trabalho (ícone 📝, sumário fixado)
        especificacao.xml       só quando o geral é dividido: especificação, critérios, decisões (📋, largura wide)
        evidencias/             imagens, saídas de teste e diagramas (board `.excalidraw`) citados
```

Hierarquia: **projeto → mês → pasta do trabalho (branch)**.
- **`<projeto>`**: nome da pasta do repositório principal, nunca o da worktree. Fica direto em `projeto_anotacao`.
- **Mês**: dentro do projeto. O da pasta é o mês em que o trabalho **começou** (relógio do computador). Nome
  `AAAA-MM_<mês>` (ex.: `2027-01_janeiro`, `2027-02_fevereiro`, …, `2027-12_dezembro`) — o número na frente ordena
  e o nome diz o mês. Crie (`quiet mkdir`) quando o primeiro trabalho daquele mês começar. Trabalho que virar o mês
  continua na pasta onde começou (as datas nos títulos mostram); trabalho novo entra na pasta do mês novo.
- **`001_<branch>`** (ou **`001_<assunto>`**): pasta do trabalho, dentro da pasta do mês, com número de 3 dígitos na
  frente na ordem em que os trabalhos daquele mês começaram (001, 002, 003…). O nome depois do número é a branch de
  trabalho com `/` e `\` trocados por `-` (`fix/login` vira `fix-login`), nunca o nome interno `av/...`; quando o
  trabalho é feito **direto na `main`** (sem branch), use um nome curto do próprio trabalho, com `_` entre palavras:
  `001_plugin_quiet`, nunca `001_main`. Nunca renumere uma pasta existente; novo entra no fim.
- **Arquivos**: **documentos do Quiet** (`README.xml`, `notas.xml`, `especificacao.xml`; os comandos os chamam sem a
  extensão: `.../notas`). Não use `.md`: página Markdown não guarda cor, alinhamento, numeração nem ícone/capa
  (`bad_kind`). Nomes fixos, sem número e sem data: a data vive nos títulos da Linha do tempo.
- **Quebra em dois**: quando `notas.xml` passar de ~300 linhas ou ~20 mil caracteres, divida por assunto — a
  especificação (problema, evidência, causa raiz, critérios de aceite, decisões) vai para `especificacao.xml`, e
  `notas.xml` fica com estado, linha do tempo (um resumo por etapa, com menção a `especificacao`), arquivos, evidências
  e pendências. O README aponta os dois. Só crie `especificacao.xml` quando houver conteúdo real.

## Estilo (como o Quiet deve mostrar)

Tudo é escrito em Markdown nos comandos (`new --md-file`, `insert --md`, `replace --md`) e o Quiet converte em blocos:

| Elemento | Como escrever | Observação |
| -------- | ------------- | ---------- |
| Situação | `> [!success] Situação: concluído` + linha `> Atualizado em AAAA-MM-DD HH:MM` | callout colorido com ícone; tipo conforme a situação, ver abaixo |
| Destaque de resumo/pendência | `> [!tip] …`, `> [!warning] …`, `> [!danger] …`, `> [!note] …`, `> [!info] …`, `> [!important] …` | callout com ícone e cor (Feishu) |
| Link para outro doc | `[[projeto_anotacao/<projeto>/<AAAA-MM_mes>/<NNN_branch>/notas]]` | vira menção clicável, aparece nas referências (backlinks); caminho completo, senão `ambiguous` |
| Separador | `---` | vira um bloco `divider` |
| Tarefa | `- [ ]` / `- [x]` | vira `todo`; marcar com `quiet set <doc>#REF --done`/`--undone` |
| Tabela, código, imagem | `\| a \| b \|`, blocos ```` ``` ````, `![alt](arquivo.png)` | tabelas com cabeçalho |
| Ênfase | `**negrito**`, `` `código` ``, ~~riscado~~ | — |

Tipos de callout: `[!note]` azul (em andamento) · `[!success]` verde (concluído) · `[!warning]` amarelo (aguardando) ·
`[!danger]` vermelho (interrompido) · `[!tip]` verde-luz · `[!info]` azul-claro · `[!important]` roxo.

**Bloco de código sempre com a linguagem certa** na cerca (```` ```bash ````, ```` ```rust ````, ```` ```json ````…),
usando um nome que o Quiet reconhece: `bash`/`sh`/`zsh`, `shell`, `powershell`, `js`/`javascript`, `ts`/`typescript`,
`rust`, `python`/`py`, `java`, `kotlin`, `go`, `c`/`cpp`/`c#`, `sql`, `html`, `css`, `xml`, `json`, `yaml`/`yml`,
`toml`/`ini`, `markdown`/`md`, `mermaid`, `latex`/`tex`, `diff`, `swift`, `r`, `php`, `ruby`, `perl`, `lua`,
`vb`/`vbs`, `makefile`, `cmake`, `dockerfile`; `text`/`plain`/`txt` = Plain Text (sem cor). **Não existem no Quiet**
(`bat`, `batch`, `cmd`, `dos`, `console` ficam sem realce): para trecho `.bat`/`.cmd` use `shell`. `quiet set` não tem
`--lang`: para corrigir a linguagem de um bloco já escrito, troque o bloco inteiro com
`quiet replace "<doc>#REF" --md-file <arquivo com ```lang …>`.

**Icons e props** (já vêm do template; ao criar sem template, `quiet props`):
`README` → `--icon "📌" --width standard` · `notas` → `--icon "📝" --width standard --outline on` ·
`especificacao` → `--icon "📋" --width wide --outline on` (`--outline on` fixa o sumário; `--reading on` liga o modo
leitura; `--cover ARQUIVO` põe capa e copia a imagem para `<doc>.assets/`; `--cover none` tira).

**Também dá para usar** (detalhes na skill `quiet`, arquivo `referencia.md`, seção "Estilo e formatação", e `quiet help`):
- **Capa**: `quiet props "<doc>" --cover ARQUIVO.png` (`--cover-x`/`--cover-y` de -1 a 1 posicionam; `--cover none` tira).
- **Imagem no corpo**: `![alt](arquivo.png)` em `new`/`insert`/`replace` copia para `<doc>.assets/` (não há redimensionar no CLI).
- **LaTeX**: `$a^2+b^2=c^2$` inline e `$$E=mc^2$$` em bloco; ```` ```math ```` **não** funciona (vira texto).
- **Cores de bloco** (não só callout): `quiet set <doc>#REF --bg light-blue` (trecho), `--highlight yellow --color green`
  (resultado), `--align`, `--seq-auto` (numerar título), `--nowrap 2,3` (tabela). `none` limpa. Só bloco inteiro.
- **Diagrama Excalidraw**: fica **dentro de `evidencias/`** (ou numa pasta separada própria), nunca solto ao lado de
  README/notas/especificacao: `quiet new "diagrama" --kind board --in "<pasta>/evidencias"` → `quiet board add
  "<pasta>/evidencias/diagrama" --elements '<JSON com rectangle/ellipse/diamond/text/arrow…; seta presa por
  start/end; label {"text"}>'`; conferir com `quiet render "<pasta>/evidencias/diagrama" --png --out diag.png`;
  **anexar na nota**: `quiet insert "<pasta>/notas" --end --md '![Diagrama](diag.png)'` (copia para `<doc>.assets/`,
  vira bloco `image`) e/ou menção `[[<pasta>/evidencias/diagrama]]`. Pelo CLI, `![…](diagrama.excalidraw)` e
  `![[diagrama]]` NÃO embutem o quadro (só pelo app, Insert ▸ quadro); o plugin Excalidraw do AV (Quadro,
  `excalidraw__*`) da loja do agent-vision chega aos presets/workflows que o marcam — receita e ferramentas no
  `referencia.md` da skill `quiet`.
- **Colunas, grid, anexo de arquivo, subpages, countdown**: só pelo app (o CLI lê em `blocks`, não cria).
- **Banco de dados** (`--kind table`: campos, views, filtros, CSV), **board** (`--kind board`), **comentários**
  (`quiet comment … --author`), **templates**, **histórico** (`history`/`restore`/`diff`/`blame`), **render PNG**:
  comandos no `referencia.md` da skill `quiet`.

```sh
Q="C:/Users/patri/AppData/Local/Programs/Quiet/quiet.exe"
"$Q" props "<pasta>/README"        --icon "📌" --width standard
"$Q" props "<pasta>/notas"         --icon "📝" --width standard --outline on
"$Q" props "<pasta>/especificacao" --icon "📋" --width wide --outline on
```

**Mudar a Situação** (callout): releia o ref do callout (`quiet outline <doc>`) e troque a linha toda:

```sh
"$Q" replace "<doc>#3" --md '> [!success] Situação: concluído
> Atualizado em 2027-01-01 11:07'
```

**Cores de bloco** (`quiet set <doc>#REF`; só em documento Quiet, não em `.md`): `--bg`/`--highlight`
(`light-gray … light-purple, medium-gray, gray, red, orange, yellow, green, blue, purple`, `none` limpa) e `--color`
(`gray red orange yellow green blue purple`). Use com parcimônia: um destaque `--bg light-blue` num trecho chave ou
`--color green` numa linha de resultado. Numeração automática de título: `--seq-auto` (só títulos). Alinhamento:
`--align left|center|right`. Largura de coluna: `--nowrap 2,3` / `--wrap all` (tabelas).

Para conferir como ficou: `quiet render "<doc>" --png` (desenha sem abrir a janela) ou `quiet open "<doc>"`.

## Formato dos arquivos

O esqueleto exato é o template `projeto_anotacao/Templates/anotacao` (`README.xml` e `notas.xml`): `«...»` são os
campos a trocar; as datas `{{date}} {{time}}` o Quiet preenche ao copiar. Ao preencher: apague a linha que não vale
(a de `especificacao` quando não houver), troque `«notas»`/`«especificacao»` por menções
`[[projeto_anotacao/<projeto>/<AAAA-MM_mes>/<NNN_branch>/notas]]` e `.../especificacao`, e ajuste o tipo do callout à
situação.

`README` (no disco `README.xml`)

```markdown
# «projeto» / «branch» — «título curto do trabalho»

**Projeto:** «projeto» · **Branch:** «branch» · **Início:** AAAA-MM-DD HH:MM

> [!note] Situação: em andamento
> Atualizado em AAAA-MM-DD HH:MM

«uma frase: o que este trabalho faz e por quê»

## Por onde começar

- [[projeto_anotacao/<projeto>/<AAAA-MM_mes>/<NNN_branch>/notas]] — registro completo: linha do tempo, arquivos, evidências, pendências
- [[projeto_anotacao/<projeto>/<AAAA-MM_mes>/<NNN_branch>/especificacao]] — só quando existir
- `evidencias/` — arquivos citados

## Pendências abertas

- [ ] «preencher»
```

`notas` (no disco `notas.xml`)

```markdown
# «título curto do trabalho»

> [!success] Situação: concluído
> Atualizado em AAAA-MM-DD HH:MM

## Estado atual

- [x] Diagnóstico
- [ ] Verificação real

## Resumo
«duas a quatro frases que alguém entende sem ver a conversa»

---

## Linha do tempo

### AAAA-MM-DD HH:MM — Início
«2-4 frases do que se sabia e do que foi feito»

- **Feito:** «...»
- **Arquivos:** «...»
- **Evidências:** «...»
- **Pendências:** «...»

---

## Arquivos

- `«caminho»` — «o que é / o que muda»

## Evidências

- `evidencias/«arquivo»` — «o que prova»

## Pendências e não verificado

- [ ] «preencher»

## Decisões

- «preencher»
```

Seções extras só quando houver conteúdo (`## PR` com título, destino, commit e corpo; `## Riscos`, etc.). Tire as vazias.
O `especificacao` segue a especificação do tech lead (tabelas, código, listas) e leva os mesmos callouts/divisores.

## Como registrar

- **Cada registro** é um `### AAAA-MM-DD HH:MM — <etapa>` novo, no **fim** da `## Linha do tempo` de `notas`:
  `quiet insert "<pasta>/notas" --end --md-file <arquivo.md>`.
  `<etapa>`: `inicio`, `especificacao`, `implementacao`, `validacao`, `pr` ou `conclusao` (trabalho avulso: `inicio` e
  `conclusao`). Data e hora do relógio do computador (`date +"%Y-%m-%d %H:%M"`), nunca inventadas.
- Ordem cronológica, nunca sobrescrito, nunca renumerado. **Correção** de algo já registrado é um registro novo com a
  data; não edite o antigo.
- **Ao começar** um trabalho:
  1. Pegue data e hora do relógio (`date +"%Y-%m-%d %H:%M"`) e monte a pasta do mês `AAAA-MM_<mês>` (tabela abaixo).
  2. `quiet ls projeto_anotacao`: se a pasta `<projeto>` não existe,
     `quiet mkdir "<projeto>" --in projeto_anotacao`. Dentro dela, se a pasta do mês não existe,
     `quiet mkdir "<AAAA-MM_mes>" --in "projeto_anotacao/<projeto>"`.
  3. `quiet ls "projeto_anotacao/<projeto>/<AAAA-MM_mes>"`: se já existe uma pasta `NNN_<branch ou assunto>` desse
     trabalho, use-a (acrescente o registro); senão crie a próxima com o número três dígitos:
     `quiet new "NNN_<branch ou assunto>" --template anotacao --in "projeto_anotacao/<projeto>/<AAAA-MM_mes>"` (o
     número é o maior existente + 1, começando em 001; trabalho direto na `main` usa um nome curto do trabalho, como
     `003_plugin_quiet`). A cópia já vem com ícones, callout e datas preenchidas.
  4. Preencha os `«...»` do `README` (projeto, branch, título, frase, `Início`, `Situação`) e do `notas` (título,
     `Situação`, Resumo inicial, `### AAAA-MM-DD HH:MM — Início`, e apague as seções que ainda não valem). Troque
     `«notas»` e `«especificacao»` pelas menções `[[<pasta>/notas]]` e, quando existir, `[[<pasta>/especificacao]]`.
- **Ao terminar cada etapa**: acrescente o registro, marque o `## Estado atual` (`quiet set <doc>#REF --done` /
  `--undone`), atualize o callout `Situação` (tipo conforme a tabela; `Atualizado em ...`) no `notas` e no `README`.
- `evidencias/` recebe arquivos citados pelo nome relativo (`evidencias/...`); crie com
  `quiet mkdir evidencias --in "<pasta>"` na primeira vez.
- Escreva só o que aconteceu. Teste que não rodou aparece como não rodado.
- Nunca grave senha, token, chave, conteúdo de `.env` nem dado pessoal de cliente. Troque por `<oculto>`.
- Não apague nem reescreva registro antigo; não faça commit desta pasta dentro do repositório do projeto.

Nomes dos meses (número da pasta → nome):

| 01 | 02 | 03 | 04 | 05 | 06 | 07 | 08 | 09 | 10 | 11 | 12 |
|----|----|----|----|----|----|----|----|----|----|----|----|
| janeiro | fevereiro | março | abril | maio | junho | julho | agosto | setembro | outubro | novembro | dezembro |

## Comandos do Quiet usados aqui

```sh
Q="quiet"   # com o quiet no PATH; senão o caminho do programa que vem com o app (skill quiet); no MCP: quiet__quiet / quiet__quiet_run
"$Q" ls projeto_anotacao                                # pastas de projeto (e Templates)
"$Q" ls "projeto_anotacao/agent-vision"                 # pastas de mês (AAAA-MM_mes)
"$Q" ls "projeto_anotacao/agent-vision/2027-01_janeiro" # pastas NNN_branch
"$Q" mkdir "<projeto>" --in projeto_anotacao ; "$Q" mkdir "<AAAA-MM_mes>" --in "projeto_anotacao/<projeto>"
"$Q" new "NNN_<branch>" --template anotacao --in "projeto_anotacao/<projeto>/<AAAA-MM_mes>"
"$Q" ls projeto_anotacao -r --paths --kind doc          # achar README / notas / especificacao de cada trabalho
"$Q" outline "<pasta>/notas"                            # títulos com refs
"$Q" read "<pasta>/notas#3" --section
"$Q" insert "<pasta>/notas" --end --md-file <arquivo.md>   # um registro novo
"$Q" replace "<pasta>/README#3" --md '> [!success] Situação: concluído
> Atualizado em 2027-01-01 11:07'
"$Q" set "<pasta>/notas#5" --bg light-blue ; "$Q" set "<pasta>/notas#6" --done
"$Q" props "<pasta>/notas" --icon "📝" --outline on
"$Q" mkdir evidencias --in "<pasta>"
"$Q" check                                              # links quebrados / arquivos ilegíveis
```

- Texto com acento, aspas ou várias linhas: grave um UTF-8 temporário e passe `--md-file PATH` (não cole no argv).
- Mudança grande ou em lote: `--dry-run` primeiro, ou `quiet run -e '...'` (o script inteiro é uma transação).
- `stale_ref`, `stale_rev` ou `conflict`: o usuário mexeu no documento — releia e refaça; nunca force.
- Escrita só conta quando o `quiet` imprime `saved ... rev A → B`.
- Deu errado: `quiet history "<doc>"`, depois `quiet restore "<doc>" <versão>`.
- Para mostrar ao usuário o que ficou: `quiet open "<pasta>/notas"` (sem `--focus`); conferir visual: `quiet render "<doc>" --png`.

## Ler um período

1. `quiet ls projeto_anotacao` dá os projetos (`Templates` não é projeto; um pedido escolhe um só). Em cada um,
   `quiet ls "projeto_anotacao/<projeto>"` dá as pastas de mês; pegue as que caem no período (`AAAA-MM` entre as
   duas pontas; um período dentro de um mês lê só aquela pasta).
2. `quiet ls projeto_anotacao -r --kind doc --paths` (só das pastas de mês do período) para achar os `notas`/`README`.
   `quiet outline "<doc>"` e filtre os títulos `### AAAA-MM-DD HH:MM — etapa` dentro do período (as duas pontas
   entram). Leia só as seções do período: `quiet read "<doc>#REF" --section`. `especificacao` e os `###`
   de dias anteriores são só para dúvida.
3. Responda por projeto e, dentro dele, por branch, com a última `Situação` registrada (o callout do `README`) e o
   que foi feito no período.
4. Sem registro no período, diga isso. Não complete com suposições nem com o git.

## Quiet além das notas

O `quiet` faz muito mais (documents `.xml`, databases, boards, comentários, histórico, templates, render, scripts,
sync/Feishu) — tudo registrado na skill `quiet` (arquivo `referencia.md`), pronto para usar quando o trabalho pedir
(ex.: um banco para acompanhar itens, um board para o desenho, comentários para deixar perguntas no doc). Antes de
qualquer coisa fora do padrão acima:

1. `quiet guide --compact` — o guia curto e as regras de segurança (depois `quiet guide` para o completo);
2. `skill_file` da skill `quiet`, arquivo `referencia.md` — o mapa de todas as ferramentas e capacidades do Quiet,
   comandos, API de script e regras de refs/erros;
3. `quiet help <comando>` — o detalhe de um comando;
4. fonte: https://github.com/s1dashu/quiet-md.

## Regras do Quiet (sempre)

- Edite a biblioteca pelo `quiet`, nunca gravando os arquivos por fora; deixe a pasta `.quiet/` intocada.
- Leia antes de escrever (`outline`, depois só as seções); prefira acrescentar a reescrever. Apagar, mover, renomear
  ou reescrever seção só quando o usuário pediu.
- Comentários e respostas: passe `--author` com o seu nome (Claude, Codex, Oh My Pi).
- `quiet open` mostra a página sem roubar o teclado; `--focus` só quando o usuário pedir para ir para o Quiet.
