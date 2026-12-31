# Git

As mudanças do projeto e o grafo dos commits e branches, no estilo do **Source Control** do VS Code, com os arquivos de cada commit. Só leitura: ele
não faz commit, push, pull nem troca de branch.

- **O que pede:** ver os projetos (`projects:read`) e ler os arquivos e o git deles (`files:read`). Não usa a rede.
- **Precisa de:** nada instalado. É um programa em Rust, para Linux e Windows de 64 bits, e o código está em [fontes/plugins/git](../../fontes/plugins/git).
- **Para os agents:** nada. As ferramentas dele servem só à tela.

O guia completo está em [plugin/README.md](plugin/README.md).
