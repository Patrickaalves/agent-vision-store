# Gemini Transcribe

Acrescenta ao ditado do agent-vision dois modelos do [Gemini Transcribe Live 1](https://ai.google.dev/gemini-api/docs/live-api/live-transcribe). O texto
aparece enquanto você fala e fica no rascunho: o ditado nunca envia a mensagem.

## Configurar

1. Ligue o plugin e cole a chave no cartão dele, em **Configurações → Extensões → Plugins**. **Onde conseguir** abre o Google AI Studio.
2. Em **Configurações → Conversa**, ligue **Ditado por voz** e escolha um dos dois em **Modelo do ditado**.
3. Na conversa, clique no microfone e fale.

| Modelo | O que faz |
| --- | --- |
| **Transcribe Live 1** | Transcreve palavra por palavra. |
| **Transcribe Live 1 (Smart)** | Tira hesitações, resolve correções e formata listas. Também obedece a comandos de edição, como "apague tudo". |

## Para onde vão os dados

A sua voz, o vocabulário do ditado e os nomes do projeto e da branch vão para o Google. No plano gratuito, ele pode usar esses dados para melhorar os
produtos dele. Confira os [termos](https://ai.google.dev/gemini-api/terms) e o [preço](https://ai.google.dev/gemini-api/docs/pricing).

A chave fica no chaveiro do sistema, e só este plugin a recebe. Ele pede rede porque o áudio vai por WebSocket.

## Limites

- Um ditado vai até 10 minutos.
- Precisa do Node.js do sistema, em `/usr/bin/node`, na versão 22.18 ou mais nova.
