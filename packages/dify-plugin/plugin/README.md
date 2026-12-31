# Dify

Leva os apps do seu [Dify](https://github.com/langgenius/dify) aos agents, aos workflows e aos bots do agent-vision. Usa a Open API do Dify 1.21.

## O que ele faz

- **Agents e workflows rodam um app do Dify** com `dify__run`, esperam com `dify__wait` e veem as falhas com `dify__runs`.
- **O Dify acorda um bot:** nos apps que você escolher, o plugin avisa quando uma execução termina ou falha.
- **A janela Dify** lista os apps, copia o passo de workflow pronto, traz quatro workflows para copiar e o passo a passo de instalação.

Para os agents **criarem** fluxos, crie também a conexão sugerida **Dify (MCP oficial)** e instale o pacote **Kit do Dify**, com as skills e o preset.

## Configurar

1. Com o Dify no ar, crie um token em **Conta → Tokens de acesso pessoal** e guarde-o no **Cofre** como `dify_token`.
2. Em **Acessos e extensões**, no campo `http`:

   ```json
   [{"host":"http://localhost","auth":{"source":{"from":"vault","name":"dify_token"},"scheme":"bearer"}}]
   ```

3. Ligue **Oferecer ferramentas a novas tarefas sem preset**. Sem isso, o passo `tool` de um workflow é recusado.
4. Para os avisos aos bots, preencha **Apps acompanhados** e ponha um intervalo de 60 segundos ou mais.
5. Clique em **Testar**.

O plugin não tem rede própria: cada pedido sai pelo daemon, só para o endereço liberado, e o plugin nunca vê o token.

## Dify → agent-vision

Um app acompanhado que termina no Dify pode começar um workflow do seu projeto. Num bot, crie o gatilho **Evento de plugin**, escolha **Execução do
Dify terminou** e, em **O que faz**, o workflow, com `{{event.body}}` numa das entradas. Quem escolhe o workflow é você, e não o texto do Dify. Para
responder ao Dify, o último passo do workflow chama outro app com `dify__run`.

## Limites

- O Dify não chama o agent-vision direto: o plugin consulta a cada intervalo, e o fluxo do Dify não fica esperando a resposta.

- Só roda workflow e chatflow **publicados**. Os outros tipos o Dify não deixa rodar daqui.
- Um passo de workflow espera até 100 segundos. Para mais que isso, acrescente um passo `dify__wait`.
- Uma pausa que espera uma pessoa é respondida na tela do Dify.
- As execuções que o próprio plugin começou não avisam os bots, para um workflow não disparar a si mesmo.
