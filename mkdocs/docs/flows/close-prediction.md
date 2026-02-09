# Fluxo: Encerrar previsão

Este documento descreve o fluxo de **encerrar previsão**: quem pode encerrar, quando e como a opção vencedora é definida. Não descreve UI ou componentes.

---

## Objetivo

Encerrar as apostas de uma previsão e **resolvê-la** declarando a **opção vencedora**, para que os pontos sejam distribuídos aos vencedores conforme o [sistema de pontos](../game-rules/points-system.md).

---

## Quem pode encerrar

No MVP, apenas o **criador** da previsão pode encerrá-la e escolher a opção vencedora. Não há papel separado de "moderador" ou "oráculo".

!!! note "Pergunta em aberto"
    Como tratar criador inativo (ex.: nunca encerra) ou disputas (ex.: resultado errado) está **a ser definido** (ex.: denúncia, override de admin, reembolso automático após prazo).

---

## Quando o encerramento é permitido

- **Por tempo** — As apostas são consideradas encerradas quando a **data de encerramento** foi atingida. O criador (ou o sistema) pode então executar o passo de "resolver" (escolher a opção vencedora).
- **Encerramento antecipado** — Se o criador pode encerrar **antes** da data de encerramento está **a ser definido**. Se permitido, o mesmo passo de resolver se aplica; se não, a previsão permanece ativa até a data.

---

## Visão geral do fluxo

1. **Gatilho** — O criador (ou papel autorizado) inicia "encerrar" ou "resolver" para uma previsão ativa e já passada da data de encerramento (ou encerramento antecipado é permitido).
2. **Escolher opção vencedora** — O criador escolhe **uma** opção entre as opções da previsão como vencedora. É escolha manual; não há resolução automática a partir de dados externos no MVP.
3. **Confirmar** — O status da previsão passa a **resolvido**; a opção vencedora é armazenada.
4. **Pagamento** — Os pontos são distribuídos aos usuários que apostaram na opção vencedora conforme o [sistema de pontos](../game-rules/points-system.md). Usuários que apostaram em outras opções não recebem reembolso (salvo regra de reembolso para casos de borda).

---

## Regras

- **Uma opção vencedora** — Exatamente uma opção deve ser selecionada como vencedora. Não há "empate" ou "cancelado" no fluxo base; se necessário, ver [FAQ — Casos de borda](../faq/edge-cases.md).
- **Sem alteração após resolver** — Uma vez resolvida, a opção vencedora e os pagamentos são definitivos. Reversão ou correção está **a ser definido** (ex.: só suporte/admin).
- **Pool é definitivo** — No encerramento, o pool é fixo; não há mais apostas. O pagamento é calculado a partir do pool e das apostas na opção vencedora.

---

## Resultado

- Status da previsão: **resolvido**.
- **Opção vencedora** definida.
- **Saldos dos usuários** atualizados: vencedores recebem pagamentos; perdedores já tiveram o saldo reduzido ao apostar (nenhuma alteração adicional na resolução).
