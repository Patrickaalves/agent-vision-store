---
name: accessibility-review
description: Confere a acessibilidade de uma interface (WCAG 2.2 AA). Use ao criar ou revisar tela, componente, formulário, diálogo ou tema de cores.
---

# Conferir acessibilidade

Comece pelo que impede alguém de usar a tela. Um problema é real quando você sabe dizer quem fica sem fazer o quê.

## Teclado

- Tudo o que se clica se alcança com Tab e funciona com Enter ou Espaço. `div` com `onClick` quase nunca funciona.
- O foco aparece, segue a ordem da tela e não fica preso.
- Um diálogo recebe o foco ao abrir, prende enquanto está aberto, fecha com Esc e devolve o foco a quem o abriu.
- O que aparece só ao passar o mouse também aparece no foco.

## Nome, papel e estado

- Botão só com ícone tem nome (`aria-label` ou texto escondido). O nome diz a ação, e não o desenho.
- Prefira o elemento do HTML (`button`, `a`, `label`, `table`) a um `role`. ARIA errado é pior que nenhum.
- Campo tem `label` ligado a ele. O `placeholder` não conta.
- Erro de formulário está ligado ao campo (`aria-describedby`) e é anunciado. O que muda sozinho na tela usa `role="status"` ou `role="alert"`.
- Imagem que informa tem `alt`; a decorativa tem `alt=""`.

## O que se vê

- Contraste de 4,5:1 no texto e de 3:1 em texto grande, borda de campo e ícone que informa. Meça, nos dois modos.
- Cor nunca é o único sinal: some a ela um texto, um ícone ou uma forma.
- A tela funciona com zoom de 200% e a 320 px de largura, sem rolar para o lado.
- Alvo de toque tem ao menos 24 por 24 px.
- Animação respeita `prefers-reduced-motion`.

## Como relatar

Para cada problema: onde está (`arquivo:linha`), quem é afetado e como, o critério da WCAG e o conserto mais simples. Ordene por quem fica
impedido, depois por quem tem dificuldade. O que só dá para saber com um leitor de tela de verdade, diga que falta testar.
