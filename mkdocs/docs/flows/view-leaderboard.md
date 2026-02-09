# Fluxo: Ver ranking

Este documento descreve o fluxo de **ver ranking** do ponto de vista de produto: o que o usuário pode ver e como o ranking é determinado. Não descreve telas ou layout.

---

## Objetivo

Permitir que os usuários vejam como se comparam aos outros por **pontos**, **acurácia** ou **sequência**, e opcionalmente ver **grupos** e rankings restritos a grupo.

---

## Visão geral do fluxo

1. **Entrada** — O usuário abre a seção de rankings / leaderboard (ex.: pela navegação principal).
2. **Escolher escopo** — O usuário pode ver:
   - **Leaderboard** — Ranking global (ou padrão) de usuários.
   - **Grupos** — Lista de grupos dos quais o usuário participa, possivelmente com rankings ou atividade por grupo (ex.: previsões ativas por grupo).
3. **Escolher métrica (leaderboard)** — O usuário seleciona o critério de ordenação:
   - **Pontos** — Ordenar por saldo de pontos (ou total de pontos ganhos; ver [Rankings](../game-rules/rankings.md)).
   - **Acurácia** — Ordenar por porcentagem de previsões corretas (entre as resolvidas em que participou).
   - **Sequência** — Ordenar pela sequência de vitórias atual (ou melhor).
4. **Ver lista** — O usuário vê uma lista ordenada de usuários com:
   - Posição (rank)
   - Identificador / nome do usuário
   - Valor da métrica selecionada (pontos, acurácia %, sequência)
   - Opcional: variação em relação ao período anterior (subiu/desceu/sem mudança)
   - Opcional: distintivos

---

## Regras

- **Ordem** — Decrescente pela métrica selecionada (maior é melhor). O desempate está **a ser definido** (ver [Rankings](../game-rules/rankings.md)).
- **Quem aparece** — Todos os usuários elegíveis (ex.: qualquer um com conta, ou com pelo menos uma previsão resolvida se houver limite). "Ocultar do ranking" está **a ser definido**.
- **Rankings por grupo** — Se exibidos, só aparecem membros desse grupo; as regras de métrica e ordem são as mesmas.

---

## Resultado

O usuário entende sua posição e a dos outros em relação à métrica e ao escopo escolhidos. Nenhum dado é modificado; é um fluxo somente leitura.
