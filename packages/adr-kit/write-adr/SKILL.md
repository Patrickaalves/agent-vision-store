---
name: write-adr
description: Escreve ou atualiza uma decisão de arquitetura (ADR). Use quando uma escolha difícil de reverter foi feita, quando alguém pergunta por que algo é assim, ou quando uma decisão antiga deixou de valer.
---

# Escrever uma ADR

Uma ADR conta a quem chegar depois **por que** o projeto escolheu um caminho. Ela não é manual nem ata.

## Antes de escrever

1. Procure as decisões que já existem (`docs/adr`, `docs/decisions` ou parecido) e siga o formato, o idioma e a numeração delas. Sem nenhuma, crie
   `docs/adr/0001-titulo-curto.md`.
2. Veja se a decisão já foi registrada. Se a nova troca uma antiga, marque a antiga como substituída, com o link, e não apague o texto dela.
3. Leia o código e a conversa em que a escolha foi feita. Se você não sabe o motivo, pergunte. Motivo inventado é pior que nenhum.

## Vale uma ADR?

Vale quando desfazer custa caro, quando havia outra opção razoável, ou quando a escolha surpreende quem lê o código. Nome de variável e detalhe
que cabe num comentário não valem.

## O texto

O arquivo `modelo.md`, ao lado deste, tem as seções. Em cada uma:

- **Contexto:** o problema e o que limitava a escolha, com fatos e números que você viu.
- **Decisão:** o que ficou decidido, em frases diretas, no presente.
- **Alternativas:** cada opção séria e o que a tirou da disputa. Diga o que ela tinha de bom.
- **Consequências:** o que ficou mais fácil, o que ficou mais difícil e o que faria a decisão ser revista.

Cabe em uma ou duas páginas. O título diz a decisão ("Os pacotes são assinados"), e não o assunto ("Segurança dos pacotes").
