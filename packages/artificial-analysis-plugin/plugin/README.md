# Artificial Analysis

Plugin oficial da loja para buscar benchmarks e preços de modelos pela API v2 do [Artificial Analysis](https://artificialanalysis.ai).

## Configuração

1. Instale o plugin em **Configurações → Plugins → Plugins na loja → Artificial Analysis** (ou `av plugin install-official artificial-analysis`).
2. Crie uma chave em https://artificialanalysis.ai/data-api e salve-a no **Cofre** (por exemplo, `artificial-analysis-key`).
3. Em **Acessos e extensões → http**, libere o domínio com a credencial do Cofre no cabeçalho `x-api-key`:

```json
[
  {
    "host": "artificialanalysis.ai",
    "auth": {
      "source": { "from": "vault", "name": "artificial-analysis-key" },
      "scheme": { "header": "x-api-key" }
    }
  }
]
```

4. Ligue o plugin e escolha o plano da API (**Gratuito** ou **Pro ou comercial**) nas configurações do plugin.
5. Em **Uso** ou no seletor de modelos, atualize os benchmarks sob demanda.
