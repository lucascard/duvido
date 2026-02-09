# Fluxo: Criar previsão

Este documento descreve o fluxo de **criar previsão**: o que o usuário informa, em que ordem e qual o resultado. Não descreve layout de UI ou componentes.

---

## Objetivo

Permitir que um usuário autenticado crie uma nova previsão que ficará **ativa** e aceitará apostas até ser encerrada e resolvida.

---

## Visão geral do fluxo

O usuário percorre um número pequeno de **passos** (ex.: 3) para informar:

1. **Pergunta e descrição opcional**
   - **Título** (obrigatório) — A pergunta ou afirmação da previsão. O tamanho mínimo (ex.: 5 caracteres) é regra de produto para evitar previsões vazias ou triviais; o valor exato está **a ser definido**.
   - **Descrição** (opcional) — Contexto ou esclarecimento adicional.

2. **Tipo e opções**
   - **Tipo** — Sim/não ou múltipla escolha.
   - **Opções:**
     - Sim/não: exatamente duas opções (ex.: "Sim", "Não"); não é necessário mais nenhum input.
     - Múltipla escolha: o usuário informa pelo menos dois rótulos. O número máximo de alternativas está **a ser definido**.

3. **Duração e visibilidade**
   - **Duração** — Por quanto tempo a previsão fica aberta para apostas. Expressa como janela de tempo (ex.: 1h, 6h, 12h, 1d, 3d, 7d). A **data de encerramento** é calculada a partir do momento de criação + duração.
   - **Visibilidade** — Pública ou privada. Se privada, o usuário escolhe **um grupo** (entre os que participa). Se pública, a previsão é visível a todos.

Após a confirmação do usuário, a previsão é **criada** e fica **ativa**.

---

## Validação

- **Título** — Obrigatório; tamanho mínimo aplicado (ex.: ≥ 5 caracteres).
- **Opções** — Para múltipla escolha, pelo menos dois rótulos não vazios. Rótulos vazios ou duplicados podem ser rejeitados; regras exatas estão **a ser definidas**.
- **Duração** — Deve ser um dos presets permitidos (ou dentro do intervalo permitido). Não há duração zero ou negativa.
- **Visibilidade** — Se privada, um grupo válido deve ser selecionado. O usuário deve ser membro desse grupo.

---

## Resultado

- Uma nova **previsão** é criada com:
  - Criador = usuário atual
  - Status = ativo
  - Opções com totais de pontos e número de apostadores iniciais (zero)
  - Data de encerramento = momento de criação + duração
  - Visibilidade e grupo (se privada) conforme escolhido
- O usuário volta à experiência principal (ex.: início ou feed), e a nova previsão aparece onde se aplica (ex.: em "minhas previsões" ou no feed do grupo).

---

## Após a criação

- O criador pode **encerrar** a previsão após a data de encerramento (e opcionalmente escolher a opção vencedora) conforme descrito em [Encerrar previsão](close-prediction.md).
- **Editar** ou **cancelar** a previsão após a criação está **a ser definido** (ver [Ciclo de vida da previsão](../game-rules/prediction-lifecycle.md)).
