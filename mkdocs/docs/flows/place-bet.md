# Fluxo: Fazer aposta

Este documento descreve o fluxo de **fazer aposta**: quando o usuário pode apostar, o que escolhe e como isso afeta a previsão e seu saldo. Não descreve UI ou componentes.

---

## Objetivo

Permitir que o usuário comprometa **pontos** em uma **opção** de uma previsão **ativa**. A aposta aumenta o total de pontos e o número de apostadores da opção e reduz o saldo de pontos do usuário.

---

## Pré-condições

- A previsão está **ativa** (apostas abertas).
- A **data de encerramento** ainda não passou.
- O usuário tem **saldo de pontos suficiente** para o valor escolhido.
- O usuário **pode** ver e participar da previsão (ex.: se privada, deve estar no grupo).

---

## Visão geral do fluxo

1. **Selecionar previsão** — O usuário abre uma previsão (pelo feed, grupo ou detalhe).
2. **Selecionar opção** — O usuário escolhe **uma** opção (ex.: "Sim", "Não", ou uma das múltipla escolha). No modelo atual, **uma aposta por usuário por previsão**; o usuário não pode dividir pontos entre opções.
3. **Selecionar valor** — O usuário escolhe quantos **pontos** apostar. O valor pode ser limitado por:
   - Aposta mínima (se houver) — **a ser definido**.
   - Aposta máxima (se houver) — **a ser definido** (ex.: por previsão ou a partir do saldo).
   - Saldo atual do usuário — não pode ultrapassar.
4. **Confirmar** — O usuário confirma a aposta. O sistema:
   - Desconta o valor do saldo do usuário.
   - Adiciona o valor ao total de pontos da opção escolhida.
   - Incrementa o número de apostadores da opção (se o usuário é novo nessa opção; se está alterando uma aposta existente, ver abaixo).
   - Registra a aposta do usuário (opção + valor) para esta previsão.

---

## Alterar ou cancelar uma aposta

- **Alterar opção ou valor** — Se o usuário pode **editar** a aposta (mudar opção ou valor) enquanto a previsão ainda está ativa está **a ser definido**. Se permitido, o valor anterior é devolvido ao pool (e o saldo do usuário ajustado) e a nova aposta é aplicada.
- **Cancelar aposta** — Se o usuário pode **remover** a aposta por completo (receber os pontos de volta) antes do encerramento está **a ser definido**. Se permitido, a participação dele é removida da opção e devolvida ao saldo.

---

## Resultado

- O **saldo** do usuário é reduzido pelo valor da aposta.
- O **pool** da previsão e o **total de pontos** e **número de apostadores** da opção escolhida são atualizados.
- A **aposta** do usuário é armazenada (id da opção + valor). Quando a previsão for resolvida, isso será usado para calcular o pagamento (ver [Sistema de pontos](../game-rules/points-system.md)).

---

## Visibilidade

- Outros usuários podem ver dados agregados (ex.: total de pontos por opção, número de apostadores). Se apostas individuais ou valores são visíveis está **a ser definido** (ex.: "usuário X apostou 100 no Sim" vs. só totais).
