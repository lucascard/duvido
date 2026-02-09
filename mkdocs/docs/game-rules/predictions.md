# Previsões

Este documento define o que é uma previsão, quem pode criá-la, quais tipos existem e como funciona a visibilidade. O foco é conceitual; UI e APIs não são descritas.

---

## Definição

Uma **previsão** é uma pergunta com um conjunto fixo de **opções** (resultados). Os usuários alocam **pontos** às opções; quando a previsão é **resolvida**, uma opção é declarada vencedora e os pontos são distribuídos conforme o [sistema de pontos](points-system.md).

Cada previsão tem:

- **Criador** — O usuário que a criou; no MVP, o criador encerra a previsão e escolhe a opção vencedora.
- **Título** — A pergunta ou afirmação (ex.: "X vai acontecer até a data Y?").
- **Descrição** — Contexto ou esclarecimento opcional.
- **Tipo** — Sim/não ou múltipla escolha (ver abaixo).
- **Visibilidade** — Pública ou privada (ver abaixo).
- **Opções** — Os resultados possíveis; cada uma tem um rótulo e acumula total de pontos e número de apostadores.
- **Data de encerramento** — Quando as apostas terminam; depois disso, a previsão pode ser encerrada e resolvida.
- **Status** — Ativo, encerrado ou resolvido (ver [Ciclo de vida da previsão](prediction-lifecycle.md)).

---

## Quem pode criar uma previsão

No produto pretendido, **qualquer usuário autenticado** pode criar uma previsão. Não há papel ou permissão especial no MVP; a criação é aberta a todos.

!!! note "Pergunta em aberto"
    Se a criação será condicionada (ex.: pontos mínimos, idade da conta ou verificação) está **a ser definido** para uma versão futura.

---

## Tipos de previsão

### Sim/não

- Exatamente **duas opções** (ex.: "Sim" e "Não").
- Simples e rápido de criar e de apostar.
- Melhor para resultados binários.

### Múltipla escolha

- **Duas ou mais** opções (ex.: "Opção A", "Opção B", "Opção C").
- Usada quando há vários resultados plausíveis (ex.: "Quem vai ganhar?", "O que acontece primeiro?").
- O número mínimo de alternativas é dois; o máximo pode ser limitado (ex.: legibilidade e justiça). O limite superior exato está **a ser definido**.

---

## Visibilidade

- **Pública** — A previsão é visível e apostável por todos os usuários (respeitando regras gerais do app). Pode aparecer em um feed global ou de exploração.
- **Privada** — A previsão fica restrita a um **grupo**. Só membros desse grupo podem vê-la e apostar. O criador escolhe o grupo ao criar a previsão.

Uma previsão pertence a no máximo um grupo quando privada; quando pública, não tem associação a grupo para fins de visibilidade.

---

## Opções e pool

- Cada **opção** tem um **rótulo** e acumula:
  - **Total de pontos** — Soma de todas as apostas nessa opção.
  - **Número de apostadores** — Quantidade de usuários que apostaram nessa opção.
- O **pool total** da previsão é a soma dos totais de pontos de todas as opções. Ele aumenta conforme os usuários apostam até a previsão ser encerrada.

Odds ou probabilidades implícitas podem ser derivadas dos totais por opção (ex.: para exibição), mas os dados canônicos são totais de pontos e número de apostadores; a fórmula de distribuição está definida no [Sistema de pontos](points-system.md).
