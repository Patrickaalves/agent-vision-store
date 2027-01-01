# Quiet: notas para agents

Pacote da loja do agent-vision com duas skills e um preset para quem usa o [Quiet](https://quiet.md) — as notas locais
em `.xml`, `.md`, `.excalidraw` e `.sqlite` editadas pelo `quiet` e pelo app.

- **`quiet`** (skill): como achar o `quiet`, como ligar o MCP do Quiet ao agent-vision (conexão `quiet`, stdio
  `quiet mcp --app`), como ler, escrever, estilizar (callouts, ícones, capa, cores, matemática, linguagem de código,
  menções), desenhar diagramas Excalidraw e usar bases de dados, quadros, comentários, histórico, templates e scripts.
  O arquivo `referencia.md`, ao lado do `SKILL.md`, traz o mapa completo dos comandos e da API de script.
- **`anotacao-projeto`** (skill): o padrão de memória dos projetos na pasta `projeto_anotacao` (projeto → mês →
  `NNN_<branch>`), com `README.xml`, `notas.xml`, `especificacao.xml` e `evidencias/`; linha do tempo sem sobrescrever
  registros e leitura por período.
- **`quiet-anotador`** (preset): o preset que já usa as duas skills.

## Texto das skills

As skills foram escritas a partir do guia do Quiet (https://github.com/s1dashu/quiet-md, licença MIT) e da experiência de
uso com o agent-vision. Comportamentos marcados como testados foram conferidos na versão 0.2.20 do Quiet: o `quiet set`
não troca a linguagem de um bloco de código, `bat`/`cmd`/`dos` não têm realce, `![[...]]` e `![...](arquivo.excalidraw)`
não embutem um quadro dentro de uma nota (renderize em PNG e insira a imagem; a menção `[[...]]` abre o quadro).

## O que o pacote não faz

O MCP do Quiet é um servidor **stdio local** (`quiet mcp --app`); um plugin de fora da loja não pode sugerir essa
conexão (só HTTP) e plugins não distribuem skills. Por isso o cadastro da conexão é feito uma vez em Configurações →
Conexões → Nova conexão, como a skill `quiet` explica. O pacote é do tipo "o que instrui os agents": instalar mostra o
texto inteiro antes de aceitar.

Licença: MIT.
