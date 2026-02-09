# FAQ — Geral

Perguntas frequentes sobre o PredictR do ponto de vista de produto.

---

## O que é o PredictR?

PredictR é um app mobile-first em que os usuários criam e participam de **previsões** usando **pontos virtuais**. Não há dinheiro real. Os usuários sobem em **rankings** (por pontos, acurácia ou sequência), conquistam **distintivos** e usam **grupos** para previsões privadas. Veja [Visão geral](../vision/overview.md).

---

## Quem pode criar uma previsão?

Qualquer usuário autenticado. Não há permissão especial no MVP. Veja [Previsões — Quem pode criar](../game-rules/predictions.md#quem-pode-criar-uma-previsao).

---

## Quem decide o resultado de uma previsão?

O **criador** da previsão a encerra e escolhe a **opção vencedora**. Não há resolução automática (ex.: por API ou oráculo) no MVP. Veja [Encerrar previsão](../flows/close-prediction.md) e [Ciclo de vida da previsão](../game-rules/prediction-lifecycle.md).

---

## Os pontos são dinheiro real?

Não. Os pontos são apenas virtuais. Não podem ser trocados por dinheiro nem por nada de valor real. Veja [ADR-001: Sem dinheiro real](../decisions/adr-001-no-real-money.md) e [Sistema de pontos](../game-rules/points-system.md).

---

## Para que servem os grupos?

Grupos permitem restringir previsões a um conjunto de usuários. Uma previsão **privada** é visível e apostável apenas por membros de um grupo escolhido. Grupos também podem ser usados para exibir leaderboards restritos ao grupo. Veja [Grupos](../game-rules/groups.md).

---

## Como ganho pontos?

Você gasta pontos ao apostar; ganha pontos ao vencer (sua parte do pool quando sua opção vence). Se novos usuários recebem **saldo inicial** está **a ser definido**. Veja [Sistema de pontos](../game-rules/points-system.md).

---

## O que é acurácia? O que é sequência?

- **Acurácia** — A porcentagem das suas previsões resolvidas em que você apostou na opção vencedora.
- **Sequência** — O número de previsões resolvidas consecutivas que você venceu. Zera quando você perde.

Ambas são usadas em rankings e possivelmente em distintivos. Veja [Glossário](../vision/glossary.md).

---

## Existe backend?

O MVP atual é **apenas client-side** com dados mockados. Não é necessário backend nem persistência para ler esta documentação; a documentação descreve o produto **pretendido** para que um futuro backend implemente as mesmas regras. Veja [ADR-002: MVP client-side](../decisions/adr-002-client-side-mvp.md).
