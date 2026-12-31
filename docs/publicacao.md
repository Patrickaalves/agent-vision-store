# Publicação

Como o catálogo sai daqui e chega ao app, e o que configurar uma vez. Sem a chave, o workflow só confere os pacotes.

## O que acontece na `main`

| Job | O que faz | Vê a chave? |
| --- | --- | --- |
| **Conferir os pacotes** | testes, regras, registro, e monta os `.tar.gz` e o `index.json` | não |
| **Conferir os programas em Rust** | compila de novo e exige os mesmos bytes do pacote | não |
| **Testar os plugins no Windows** | os testes dos plugins, onde eles rodam sem sandbox | não |
| **Assinar e publicar** | espera a aprovação, assina o índice e cria a release de cada versão nova | sim |
| **Pôr o catálogo no ar** | publica o `index.json`, a assinatura e as imagens da vitrine (`media/`) no GitHub Pages | não |

O job que vê a chave não roda nenhum programa do repositório. Se uma release já existe, ele confere que o arquivo dela é idêntico ao
registro, e para se não for.

**Todo merge espera uma aprovação.** Abra a execução em **Actions**, clique em **Review deployments** e aprove o `catalogo`. Se outro commit
entrar na `main` durante a espera, quem publica é a execução dele, que pede a própria aprovação. Um commit com `[skip ci]` não tem execução:
nesse caso o job falha e mostra o comando que publica, `gh workflow run store.yml --ref main`.

A conferência também avisa quando a cópia do SDK de um plugin ficou diferente da do agent-vision. É só um aviso: leve a cópia nova na próxima
versão do plugin.

## Configurar

Precisa do [minisign](https://jedisct1.github.io/minisign/) 2 ou mais novo e da CLI `gh`, e é para fazer na sua máquina: a chave privada não deve passar por
outro lugar.

1. Crie dois pares de chaves, um para usar e um de reserva. Use senhas diferentes. As públicas começam por `U0`: é o formato do minisign 2,
   que resiste a computador quântico. O app também aceita as antigas, que começam por `RW`.

   ```sh
   minisign -G -p store.pub -s store.key
   ```

   ```sh
   minisign -G -p store-reserva.pub -s store-reserva.key
   ```

2. Guarde o `store-reserva.key` e a senha dele fora do GitHub, num gerenciador de senhas ou num pendrive.
3. Em **Settings → Environments → catalogo**, limite o ambiente à branch `main`. O ambiente aparece depois da primeira execução do workflow.
4. Grave a chave em uso e a senha nesse ambiente:

   ```sh
   gh secret set STORE_SIGNING_KEY --env catalogo --repo pedroluizmossi/agent-vision-store < store.key
   ```

   ```sh
   gh secret set STORE_SIGNING_PASSWORD --env catalogo --repo pedroluizmossi/agent-vision-store
   ```

5. Em **Settings → Pages**, escolha **GitHub Actions** como origem.
6. Commite o `store.pub` e o `store-reserva.pub` na raiz. O workflow roda e publica o primeiro catálogo.

As duas chaves públicas também precisam ir no app, antes da primeira versão com a loja.

## Testar no app antes de publicar

O app aceita um catálogo servido na sua máquina, assinado com uma chave de teste. Não use as chaves da loja aqui.

1. Crie a chave de teste, fora do repositório, com `minisign -G -p /tmp/teste.pub -s /tmp/teste.key`.
2. Monte e assine o catálogo:

   ```sh
   python3 scripts/store.py build dist --local http://127.0.0.1:8099
   ```

   ```sh
   minisign -S -s /tmp/teste.key -m dist/index.json -x dist/index.json.minisig
   ```

3. Sirva a pasta:

   ```sh
   python3 -m http.server 8099 --bind 127.0.0.1 --directory dist
   ```

4. Feche o agent-vision e abra o daemon ou o app com o endereço e a chave de teste:

   ```sh
   AV_STORE_URL=http://127.0.0.1:8099/index.json AV_STORE_KEY="$(tail -n 1 /tmp/teste.pub)" av daemon
   ```

O app só troca de catálogo quando o número cresce. Se ele já guardou um mais novo, apague o `packages/catalog.json` da pasta de dados.

## Se algo der errado

- **A chave em uso vazou ou se perdeu.** Troque os segredos pelos da reserva e o `store.pub` pelo dela. O app já conhece as duas, então a loja
  continua funcionando. Depois crie outra reserva e a leve ao app na versão seguinte.
- **As duas se perderam.** Quem já tem o app só volta a ter loja atualizando para uma versão com chaves novas.
- **Um pacote publicado tem problema.** Acrescente a versão em `revoked.json` e publique uma corrigida. Não apague nem troque o arquivo da release.
- **O histórico da `main` não pode ser reescrito.** O número do catálogo é a conta de commits, e o app recusa um número que diminuiu.
