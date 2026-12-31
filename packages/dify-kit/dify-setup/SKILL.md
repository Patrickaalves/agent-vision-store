---
name: dify-setup
description: Instala o Dify neste computador e o liga ao agent-vision (Docker, token, Cofre, plugin e conexão). Use quando a pessoa pedir para instalar, configurar, atualizar ou consertar a ligação com o Dify, ou quando as ferramentas do Dify não respondem.
---

# Instalar e configurar o Dify

Comece pelo que já existe. Se a ferramenta `status` do plugin Dify estiver disponível, ela diz o que falta. Sem ela, veja se o servidor responde:

```sh
curl -s http://localhost/openapi/v1/_version
```

Uma resposta como `{"version":"1.21.0","edition":"COMMUNITY"}` quer dizer que o Dify está no ar: pule para **Ligar ao agent-vision**.

## Instalar

Peça autorização antes: são vários contêineres, alguns GB para baixar e uns 3 a 4 GB de memória em uso.

1. Confira o Docker com o Compose 2.35 ou mais novo: `docker compose version`.
2. Veja se a porta 80 está livre: `ss -ltn 'sport = :80'`.
3. Baixe a versão exata e prepare o `.env`:

   ```sh
   git clone --depth 1 --branch 1.21.0 https://github.com/langgenius/dify.git
   cd dify/docker
   cp .env.example .env
   openssl rand -hex 32
   ```

   Se já existe um `.env`, edite o atual em vez de trocá-lo. O valor gerado vai em `DIFY_AGENT_LOCAL_SANDBOX_AUTH_TOKEN`.
4. Se a porta 80 estiver ocupada, ponha `EXPOSE_NGINX_PORT=8088` no `.env`. Daí em diante, o endereço é `http://localhost:8088`.
5. Suba e confira: `docker compose up -d` e `docker compose ps --all`. O `init_permissions` termina com código 0, e é o esperado.
6. A pessoa abre `http://localhost/install` e cria a conta dela. Você não preenche a senha.

Para desligar sem perder nada: `docker compose stop`. **Nunca use `docker compose down -v`**: apaga os apps e as contas.

## Ligar ao agent-vision

Estes passos são da pessoa, porque passam pelo token dela. Diga um de cada vez.

1. No Dify, em **Conta → Tokens de acesso pessoal**, criar um token. No navegador comum: no embutido, o botão de copiar o token não funciona.
2. No agent-vision, guardar o token no **Cofre** com o nome `dify_token`. Nunca na conversa.
3. Instalar o plugin **Dify** e, em **Acessos e extensões**, colar no campo `http`:

   ```json
   [{"host":"http://localhost","auth":{"source":{"from":"vault","name":"dify_token"},"scheme":"bearer"}}]
   ```

4. Ligar ali **Oferecer ferramentas a novas tarefas sem preset**, para os workflows poderem chamar o Dify.
5. Em **Conexões**, criar a conexão `dify`, do tipo HTTP, em `http://localhost/openapi/v1/mcp`, com o mesmo segredo do Cofre como `bearer`. É ela
   que cria e altera fluxos.
6. No preset **Construtor Dify**, marcar a conexão `dify` e os plugins Dify e do navegador.

Confira com a ferramenta `status` do plugin ou com o botão **Testar** dele.

## Quando não funciona

| Sinal | O que fazer |
| --- | --- |
| não deu para falar com localhost | o Dify está desligado: `docker compose up -d` na pasta `dify/docker` |
| HTTP 502 logo depois de ligar | ele ainda está subindo: espere um minuto |
| endereço não liberado | falta o passo 3, ou o endereço não é igual ao do plugin. `localhost` e `127.0.0.1` são diferentes |
| `http://localhost` sem porta recusado | o agent-vision é antigo: atualize, ou use a porta 8088, como no passo 4 da instalação |
| o Dify recusou o token | ele venceu ou foi apagado: a pessoa cria outro e troca o valor no Cofre |
| ferramentas sem preset não autorizadas | falta o passo 4 |
| nenhum modelo encontrado | a pessoa configura um provedor no Dify, em **Configurações → Provedor de modelos** |
