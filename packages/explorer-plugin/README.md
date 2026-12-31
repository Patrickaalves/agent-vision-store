# Explorador de arquivos

A árvore de arquivos dos projetos, no estilo da do VS Code: ícones por tipo, cores do git, busca pelo nome, e criar, renomear e excluir para a
lixeira. Um espaço de trabalho mostra cada projeto dele como uma raiz da mesma árvore.

- **O que pede:** ver os projetos (`projects:read`), listar os arquivos (`files:read`) e criar, renomear e excluir (`files:write`). Não usa a rede.
- **Precisa de:** Node.js 22.18 ou mais novo, em `/usr/bin/node`.
- **Para os agents:** nada. As ferramentas dele servem só à tela.

Os ícones são do [Material Icon Theme](https://github.com/material-extensions/vscode-material-icon-theme), com a
[licença deles](plugin/icons/LICENSE-material-icon-theme.txt) (MIT).

O guia completo está em [plugin/README.md](plugin/README.md).
