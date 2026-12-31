# Pesquisar

Pesquisa e substitui texto nos arquivos de um projeto, de um espaço de trabalho ou de todos os projetos, no estilo do **Search** do VS Code.

- **O que pede:** ver os projetos (`projects:read`), pesquisar nos arquivos (`files:search`) e trocar texto neles (`files:replace`). Não usa a rede.
- **Precisa de:** nada instalado. É um programa em Rust, para Linux e Windows de 64 bits, e o código está em [fontes/plugins/search](../../fontes/plugins/search).
- **Para os agents:** nada. As ferramentas dele servem só à tela.

Não há desfazer: confira a troca pelo git.

O guia completo está em [plugin/README.md](plugin/README.md).
