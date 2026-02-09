# Rankings

Este documento define como os **rankings** (leaderboards) funcionam no PredictR: o que medem, quem aparece e como a ordem e a variação são definidas.

---

## O que é um ranking?

Um **ranking** (ou **leaderboard**) é uma lista ordenada de usuários por alguma **métrica**. Serve para comparar desempenho e estimular competição. O PredictR suporta rankings por:

- **Pontos** — Saldo atual de pontos do usuário (ou total de pontos ganhos, conforme definição de produto). Quanto mais, melhor.
- **Acurácia** — Porcentagem de previsões resolvidas em que o usuário apostou na opção vencedora. Quanto maior, melhor.
- **Sequência** — **Sequência de vitórias** atual (ou melhor): número de vitórias consecutivas. Quanto maior, melhor.

O produto pode oferecer um ranking "padrão" (ex.: pontos) e permitir trocar para acurácia ou sequência. A UX exata não é especificada aqui; a regra é que a ordenação segue a métrica selecionada.

---

## Quem aparece no ranking

- **MVP:** Todos os usuários com conta e elegíveis (ex.: ainda não há "ocultar do ranking" no escopo) podem aparecer. Não há limite mínimo de atividade definido aqui; se for adicionado (ex.: "só usuários com pelo menos uma previsão resolvida"), deve ser documentado nas regras de produto.
- **Escopo:** O ranking pode ser **global** (todos os usuários) ou **restrito a um grupo** (só membros desse grupo). O MVP suporta pelo menos um leaderboard global; rankings por grupo são implícitos na existência de grupos e podem ser exibidos na visão do grupo.

---

## Ordem e empates

- Os usuários são ordenados pela métrica escolhida em ordem **decrescente** (mais pontos, maior acurácia, sequência maior = melhor posição).
- **Empates:** Quando dois ou mais usuários têm o mesmo valor, o desempate está **a ser definido** (ex.: por métrica secundária, por conquista mais antiga, ou ordem arbitrária mas estável).

---

## Posição e variação

- Cada usuário tem uma **posição** (1, 2, 3, …).
- **Variação** indica o movimento em relação a um período ou snapshot anterior (ex.: "subiu 2", "desceu 1", "sem mudança"). Com que frequência o snapshot é feito e o que significa "anterior" (ex.: último dia, última semana) está **a ser definido**; o MVP pode mostrar um placeholder ou heurística simples.

---

## Relação com distintivos

Rankings são independentes dos **distintivos**. Um usuário pode estar bem no ranking sem ter um distintivo específico, e pode ter distintivos sem estar no topo. Alguns distintivos podem ser *baseados* no ranking (ex.: "Top 10"), mas a lógica dos distintivos está definida em [Distintivos](badges.md).
