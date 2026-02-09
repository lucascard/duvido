# Sistema de pontos

Este documento descreve a **filosofia e regras pretendidas** para os pontos virtuais no PredictR. A matemática exata (ex.: fórmula de pagamento) pode não estar fechada no MVP; o objetivo aqui é enunciar princípios e perguntas em aberto.

---

## Objetivo dos pontos

- **Moeda virtual** — Os pontos são a única "aposta" no app. Não há dinheiro real.
- **Engajamento e habilidade** — Os usuários se importam com saldo e posição no ranking; os pontos criam incentivo para participar e prever bem.
- **Pool e pagamentos** — Os pontos apostados nas opções formam o **pool**; quando uma previsão é resolvida, o pool (ou uma função dele) é distribuído aos vencedores.

---

## Saldo do usuário

- Cada usuário tem um **saldo de pontos**.
- **Gastar:** Apostar desconta o valor da aposta do saldo do usuário e adiciona ao total da opção escolhida (e assim ao pool da previsão).
- **Ganhar:** Quando uma previsão é resolvida, os usuários que apostaram na opção vencedora recebem um pagamento conforme a regra de distribuição (ver abaixo).
- **Sem saldo negativo** — O usuário não pode fazer uma aposta que deixe o saldo negativo. O saldo mínimo é zero (ou o produto pode exigir um mínimo para "permanecer no jogo"; **a ser definido**).

!!! note "Pergunta em aberto"
    Se novos usuários recebem um **saldo inicial** (ex.: concessão única) e qual o valor está **a ser definido**. O MVP pode assumir que usuários têm pontos iniciais para fins de demonstração.

---

## Pool e distribuição (filosofia pretendida)

- O **pool** é a soma de todos os pontos apostados em todas as opções de uma previsão.
- Quando a previsão é **resolvida**, só os usuários que apostaram na **opção vencedora** recebem parte do pool (ou de um pool de pagamento derivado).
- **Ideia pretendida:** Os vencedores dividem o pool em proporção à sua contribuição no total da opção vencedora (estilo pari-mutuel). A fórmula exata (incluindo eventual taxa da casa) está **a ser definida** e pode ser refinada na implementação do backend.
- **Perdedores:** Os pontos apostados em opções não vencedoras não são devolvidos ao usuário no modelo padrão; eles financiam o pagamento aos vencedores (e possivelmente taxas ou reservas, se houver).

---

## Odds e exibição

- **Odds** ou probabilidades implícitas podem ser calculadas a partir dos totais por opção (ex.: participação da opção no pool total) apenas para exibição. Não são um campo armazenado separado no modelo central; são derivadas dos totais de pontos.
- O produto pode mostrar "pagamento potencial" ou "odds" para ajudar o usuário a decidir; a regra canônica continua sendo a fórmula de distribuição acima.

---

## Casos de borda (a ser definido)

- **Empate** — Se duas opções puderem ser consideradas "vencedoras" (ex.: sim/não ambos verdadeiros em algum sentido), como a resolução funciona (ex.: divisão, criador decide, reembolso) está **a ser definido**.
- **Reembolsos** — Em quais condições o usuário pode receber pontos de volta (ex.: previsão cancelada, resultado disputado, criador nunca resolve)? Ver [FAQ — Casos de borda](../faq/edge-cases.md).
- **Aposta mínima / máxima** — Se existem valores mínimos/máximos de aposta por previsão ou globais está **a ser definido**.
