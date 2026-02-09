# Ciclo de vida da previsão

Este documento descreve os **estados** de uma previsão e as **transições** entre eles. É independente de UI; define as regras de produto que qualquer implementação (atual ou futura) deve seguir.

---

## Estados

Uma previsão pode estar em um de três estados:

| Estado | Significado |
|--------|-------------|
| **Ativo** | Apostas abertas. Usuários podem apostar ou alterar apostas (dentro das regras de produto). Nenhuma opção vencedora foi definida. |
| **Encerrado** | Apostas encerradas (ex.: após a data de encerramento). Não há mais apostas; o criador (ou autoridade) deve escolher a opção vencedora. |
| **Resolvido** | A opção vencedora foi definida. Os pontos são distribuídos (ou enfileirados para distribuição) conforme o sistema de pontos. |

Não há estado "rascunho" no modelo atual: uma vez criada, a previsão fica **ativa** e visível (conforme a visibilidade) até ser encerrada.

!!! note "A ser definido"
    Se as previsões podem ser **editadas** ou **canceladas** após a criação (ex.: enquanto ainda ativas) não está definido no MVP. Se for suportado depois, regras para edições (ex.: sem edição após primeira aposta) e reembolsos devem ser especificadas.

---

## Transições

### Criação → Ativo

- Quando o usuário conclui o fluxo de [criar previsão](../flows/create-prediction.md), a previsão é criada e fica imediatamente **ativa**.
- Ela aparece nos feeds (e no grupo, se privada) e aceita apostas até a data de encerramento ser atingida ou ser encerrada manualmente.

### Ativo → Encerrado

Uma previsão passa de **ativa** para **encerrada** quando:

1. **Por tempo** — A **data de encerramento** foi atingida. A partir daí, novas apostas não são aceitas e a previsão é considerada encerrada (ou é encerrada automaticamente pelo sistema quando houver backend).
2. **Manual (se permitido)** — O criador (ou um futuro papel de "encerrador") encerra a previsão explicitamente antes da data. Se o encerramento antecipado é permitido no MVP está **a ser definido**; a intenção atual é que o criador possa encerrar quando o prazo vencer.

Quando encerrada, o pool é definitivo; não são permitidas novas apostas nem alterações em apostas.

### Encerrado → Resolvido

- O **criador** (ou autoridade designada) escolhe a **opção vencedora** na lista de opções.
- Uma vez definida a opção vencedora, a previsão está **resolvida**.
- O [sistema de pontos](points-system.md) define como o pool é distribuído aos usuários que apostaram na opção vencedora. Usuários que apostaram em outras opções não recebem reembolso no modelo padrão (ver doc de pontos para exceções, se houver).

---

## Diagrama resumido (conceitual)

```
[Criada] → Ativo → Encerrado → Resolvido
               ↑         ↑
               |         └── Criador escolhe a opção vencedora
               └── Data de encerramento atingida (ou encerramento manual)
```

---

## Quem pode encerrar e resolver

- **MVP:** O **criador** da previsão é quem a encerra e escolhe a opção vencedora. Não há papel separado de "moderador" ou "oráculo".
- **Pergunta em aberto:** Como tratar inatividade do criador (ex.: nunca resolver) ou disputas (ex.: resultado errado) está **a ser definido** (ex.: denúncia, override de admin, reembolso automático após prazo).
