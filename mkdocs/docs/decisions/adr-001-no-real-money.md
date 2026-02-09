# ADR-001: Sem dinheiro real

**Status:** Aceito  
**Contexto:** O PredictR é um app de previsões em que os usuários apostam valor em resultados. Reguladores e risco de produto dependem fortemente de esse valor ser ou não dinheiro real.

**Decisão:** O PredictR usa **apenas pontos virtuais**. Nenhum dinheiro real está envolvido na criação de previsões, nas apostas ou nos pagamentos. Os pontos não podem ser comprados com dinheiro, sacados em dinheiro nem trocados por qualquer coisa de valor real.

**Consequências:**

- **Produto** — A experiência é tratada como jogo, não como apostas. Não são necessárias licenças de jogo nem conformidade com dinheiro real para o loop principal.
- **Usuários** — Sem risco financeiro; menor fricção para experimentar o produto. A motivação é social e competitiva, não monetária.
- **Escopo** — Qualquer funcionalidade futura que introduza dinheiro real (ex.: entrada paga, saques) exigiria um novo produto e revisão jurídica; está explicitamente fora do escopo do PredictR conforme definido aqui.

**Referências:** [Visão — Princípios](../vision/principles.md), [Não-objetivos](../vision/non-goals.md), [Sistema de pontos](../game-rules/points-system.md).
