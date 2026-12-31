<!--
Título sugerido: fix(excalidraw): mantém o desenho ao trocar de quadro
O tipo no começo (feat, fix, perf, docs, chore, refactor, ci, test, build, style ou revert) é obrigatório: sem ele, o check "Labels do PR" reprova.
Remova as linhas e seções que não se aplicam. Em PRs pequenos, mantenha só Resumo e Validação.
-->

## Resumo

<!-- Abra com quem é afetado, o problema e o resultado da mudança. Se quem já instalou precisa fazer algo, diga aqui. -->

<!-- Use "Closes #123" para resolver a issue no merge ou "Relacionado a #123" para apenas vinculá-la. -->

## Pacotes

<!-- Só se o PR publica um pacote novo ou uma versão nova. Em "Passa a pedir", conte rede, escopo, autonomia, comando, chave, programa instalado
ou min_app maior, e o motivo. Permissão nova faz o app pedir a aprovação de novo a quem já usa. Se não pede nada a mais, escreva "nada". -->

| Pacote | Versão | Passa a pedir |
| --- | --- | --- |
| | | |

## Mudança de comportamento

| Cenário | Antes | Depois |
| --- | --- | --- |
| | | |

<!-- Para uma tela, um tema, um visual ou um mascote, inclua capturas no claro e no escuro. Para uma skill, um preset ou um workflow, mostre um pedido e o
resultado de verdade. O exemplo pode substituir a tabela. -->

## Para quem vai revisar

- **Decisão principal** — <!-- Qual restrição levou a esta solução? Que alternativa foi descartada e por quê? -->
- **Ponto de atenção** — <!-- Onde uma regressão seria mais difícil de detectar? Vincule o trecho do diff ou o teste. -->
- **Fora do escopo** — <!-- Qual caso próximo continua sem solução? Vincule o acompanhamento, se houver. -->

## Validação

| Ambiente | Comando ou cenário executado | Resultado observado |
| --- | --- | --- |
| | | |

**Cobertura pendente** — <!-- O que ficou sem teste ou foi simulado? Diga se o pacote foi instalado no app e, num workflow ou preset, se rodou com agents. -->

## Checklist do autor

<!-- Só o que o CI não vê: versão, registro, vitrine e formato ele já confere. Mantenha os itens aplicáveis e marque apenas o que conferiu. -->
- [ ] Conferi o diff contra a `main` e removi alterações sem relação com o PR.
- [ ] Incluí um teste que detecta a regressão ou expliquei a lacuna na validação.
- [ ] Instalei o pacote no app por um [catálogo de teste](https://github.com/pedroluizmossi/agent-vision-store/blob/main/docs/publicacao.md#testar-no-app-antes-de-publicar).
- [ ] Li inteiro o texto que os agents vão seguir.
- [ ] Conferi os textos em português e inglês, o teclado e os modos claro e escuro.
- [ ] A vitrine só promete o que o pacote faz hoje, e as imagens não têm dado de ninguém.
- [ ] Atualizei a documentação e a skill `plugin-da-loja` no que esta mudança afeta.
