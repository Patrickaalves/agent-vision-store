# ai-memory

Plugin oficial da loja para conectar os agents ao servidor MCP do [ai-memory](https://github.com/akitaonrails/ai-memory), com isolamento de projeto e lista fechada de ferramentas.

## Configuração

1. Instale o plugin em **Configurações → Plugins → Plugins oficiais** (ou `av plugin install-official ai-memory`).
2. Guarde o token do servidor do `ai-memory` no **Cofre** (por exemplo, `ai-memory-token`).
3. Em **Acessos e extensões → http**, libere a origem do servidor com a credencial do Cofre:

```json
[
  {
    "host": "http://127.0.0.1:49374",
    "auth": {
      "source": { "from": "vault", "name": "ai-memory-token" },
      "scheme": "bearer"
    }
  }
]
```

> Para um servidor remoto em HTTPS na porta padrão, informe apenas o domínio (ex.: `"memoria.empresa.com"`).

4. Ligue o plugin e use **Testar** para validar a conexão.
5. Opcionalmente, ajuste `workspace` e `project` por projeto em **Acessos e extensões** (se `project` ficar vazio, o plugin usa o nome da pasta do projeto).
