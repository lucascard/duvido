# Glossário

Definições dos termos centrais usados no PredictR. Use como fonte única de significado para discussões de produto e engenharia.

---

## Previsão

Uma **previsão** é uma pergunta com um conjunto fixo de resultados possíveis (opções). Os usuários alocam pontos virtuais às opções; quando a previsão é resolvida, uma opção é escolhida como vencedora e a distribuição de pontos segue o sistema de pontos.

- **Criador** — O usuário que cria a previsão. No MVP, o criador é responsável por encerrar a previsão e escolher a opção vencedora.
- **Tipo** — **Sim/não** (exatamente duas opções) ou **múltipla escolha** (duas ou mais opções).
- **Visibilidade** — **Pública** (visível a todos) ou **privada** (restrita a um grupo).

---

## Opção

Um dos resultados possíveis de uma previsão (ex.: "Sim", "Não", ou cada alternativa em uma pergunta de múltipla escolha). Cada opção tem **total de pontos** e **número de apostadores** que representam o pool atual e quantos participantes apostaram nela.

---

## Pool

O **pool** (ou **pool total**) de uma previsão é a soma de todos os pontos apostados em todas as opções. Ele cresce conforme os usuários apostam até a previsão ser encerrada. A distribuição pretendida do pool quando a previsão é resolvida está definida no [Sistema de pontos](../game-rules/points-system.md).

---

## Aposta

Uma **aposta** é o compromisso do usuário de um certo valor de pontos em uma opção de uma previsão. No modelo atual, um usuário pode ter no máximo uma aposta por previsão (uma opção, um valor). As apostas ficam travadas quando a previsão é encerrada.

---

## Pontos

**Pontos** são a moeda virtual do PredictR. Os usuários têm um **saldo de pontos**. Eles gastam pontos ao apostar; ganham pontos ao vencer, conforme o sistema de pontos. Não há dinheiro real. Veja [Sistema de pontos](../game-rules/points-system.md).

---

## Acurácia

**Acurácia** é uma métrica por usuário: a proporção de previsões resolvidas em que a aposta do usuário estava na opção vencedora. Em geral é expressa em porcentagem. Usada em rankings e possivelmente em distintivos.

---

## Sequência (sequência de vitórias)

Uma **sequência** (ou **sequência de vitórias**) é o número de previsões resolvidas consecutivas em que o usuário apostou na opção vencedora. Ela zera quando o usuário perde uma previsão. Usada em rankings e distintivos (ex.: "Sequência quente").

---

## Ranking / Leaderboard

Um **ranking** (ou **leaderboard**) é uma lista ordenada de usuários por alguma métrica. O PredictR suporta rankings por **pontos**, **acurácia** e **sequência**. Cada usuário pode ter uma **posição** e um indicador de **variação** (ex.: subiu/desceu em relação a um período anterior). Veja [Rankings](../game-rules/rankings.md).

---

## Grupo

Um **grupo** é um conjunto nomeado de usuários. Previsões podem ser **privadas** para um grupo, ou seja, só membros do grupo podem ver e participar. Grupos têm quantidade de membros e podem exibir quantas previsões ativas têm. Veja [Grupos](../game-rules/groups.md).

---

## Distintivo

Um **distintivo** é uma etiqueta ou conquista associada a um usuário (ex.: "Early Adopter", "Sequência quente", "Top predictor"). Distintivos são concedidos com base em regras (ex.: tamanho da sequência, limite de pontos); os critérios exatos podem ser placeholders no MVP. Veja [Distintivos](../game-rules/badges.md).

---

## Estados do ciclo de vida (previsão)

- **Ativo** — Aberto para apostas; ainda não há opção vencedora.
- **Encerrado** — Apostas encerradas; o criador ainda não (ou acabou de) escolher a opção vencedora.
- **Resolvido** — A opção vencedora foi definida; os pontos foram (ou serão) distribuídos conforme o sistema de pontos.

Veja [Ciclo de vida da previsão](../game-rules/prediction-lifecycle.md) para transições e regras.
