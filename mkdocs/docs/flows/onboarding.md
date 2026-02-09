# Fluxo: Onboarding

Este documento descreve o fluxo de **onboarding** do ponto de vista de produto: objetivo, passos e resultados. Não descreve telas ou componentes.

---

## Objetivo

O onboarding apresenta os conceitos e o valor do PredictR aos novos usuários antes de usarem o app principal. O objetivo é alinhar expectativas (previsões, pontos virtuais, grupos, rankings) e reduzir confusão.

---

## Visão geral do fluxo

1. **Entrada** — O usuário abre o app (ou é direcionado ao onboarding na primeira abertura).
2. **Slides / passos** — O usuário vê uma sequência curta de mensagens:
   - **Preveja qualquer coisa** — Crie previsões sim/não ou de múltipla escolha sobre qualquer tema.
   - **Aposte pontos** — Use pontos virtuais para apoiar previsões; sem dinheiro real.
   - **Desafie amigos** — Crie ou entre em grupos privados, ou participe de previsões globais.
   - **Suba no ranking** — Construa reputação com acurácia, sequências e distintivos.
3. **Conclusão** — O usuário pode **pular** a qualquer momento ou passar por todos os passos e **finalizar**. Depois disso, entra na experiência principal do app.

---

## Regras

- **Pular** — O usuário pode pular o onboarding e ir direto ao app. Pular equivale a concluir o fluxo para fins de "já viu o onboarding".
- **Uma vez** — O onboarding é exibido apenas uma vez (ex.: primeira abertura ou primeiro login). Como "uma vez" é persistido (ex.: flag local, campo na conta) é detalhe de implementação.
- **Sem criação de conta no fluxo** — Este fluxo não define cadastro ou login; assume que o usuário está ou será autenticado. A criação de conta pode ocorrer antes ou depois do onboarding conforme a escolha de produto.

---

## Resultado

Após o onboarding (concluído ou pulado), o usuário chega ao **app principal** (ex.: feed inicial ou explorar). A partir daí pode criar previsões, apostar, ver rankings e usar grupos conforme os demais fluxos e regras do jogo.
