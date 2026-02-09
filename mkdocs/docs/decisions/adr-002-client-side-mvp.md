# ADR-002: MVP client-side

**Status:** Aceito  
**Contexto:** O PredictR precisa validar a ideia de produto rapidamente. Construir um backend completo (auth, persistência, tempo real) atrasaria o aprendizado e aumentaria o custo antes do product-market fit.

**Decisão:** O **primeiro MVP entregue é apenas client-side**. Todos os dados e o estado são mockados ou mantidos no cliente (ex.: estado React, local storage). Não há API de backend, banco de dados nem autenticação server-side para fins deste MVP. A documentação de produto descreve as regras e fluxos **pretendidos** para que, quando um backend for construído, ele implemente o mesmo comportamento.

**Consequências:**

- **Velocidade** — O app pode ser construído e testado sem trabalho de backend. Os fluxos (onboarding, criar previsão, apostar, encerrar, ranking) são demonstráveis com dados mockados.
- **Fonte única da verdade** — Esta documentação é a referência para as regras de domínio. O front-end pode simplificar ou simular comportamento (ex.: sem persistência real); a documentação ainda define o que o produto *deve* fazer para que backend e front-end se alinhem depois.
- **Limitações** — Sem sincronização multi-dispositivo, sem consistência multi-usuário real, sem histórico durável. O MVP serve para validação e demos, não para escala de produção.

**Referências:** [Visão — Não-objetivos](../vision/non-goals.md), [FAQ — Geral](../faq/general.md).
