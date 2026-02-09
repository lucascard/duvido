# Distintivos

Este documento define o que são **distintivos** no PredictR e como devem funcionar. O conjunto exato de distintivos e critérios pode ser placeholder no MVP.

---

## Definição

Um **distintivo** é uma etiqueta ou conquista associada ao perfil do usuário. Os distintivos servem para:

- **Reconhecer comportamento ou conquista** — ex.: muitas previsões, longa sequência de vitórias, alta acurácia, adoção antecipada.
- **Sinalizar reputação** — Visíveis a outros usuários (ex.: no ranking ou no perfil).
- **Gamificação** — Incentivar engajamento contínuo sem alterar as regras centrais (pontos, resolução).

Os distintivos **não** concedem permissões especiais nem bônus de pontos na definição atual do produto; são apenas exibição e motivação.

---

## Exemplos (do conceito atual)

A tabela abaixo são exemplos que podem existir no app ou em dados mock; a lista e os critérios exatos estão **a ser definidos** em uma única fonte da verdade (ex.: config ou este doc):

| Distintivo (exemplo) | Significado pretendido (exemplo) |
|----------------------|-----------------------------------|
| Early Adopter        | Entrou ou foi ativo numa fase inicial do produto. |
| Sequência quente     | Alcançou sequência de vitórias acima de um limite (ex.: 5+). |
| Mestre dos pontos    | Atingiu saldo de pontos acima de um limite. |
| Top predictor        | Ficou no topo N do ranking (ex.: por pontos ou acurácia). |
| Borboleta social     | Alta participação em grupos ou comentários. |
| Lenda               | Conquista geral muito alta (ex.: pontos + sequência). |

Critérios (limiares, janelas de tempo e se os distintivos são permanentes ou revogáveis) estão **a ser definidos**.

---

## Conquista e revogação

- **Conquista** — O usuário ganha um distintivo quando atende aos critérios do distintivo. Se isso é avaliado em tempo real, em agenda ou sob demanda é detalhe de implementação; a regra de produto é "usuário tem o distintivo se e somente se atende aos critérios".
- **Revogação** — Se os critérios deixam de ser atendidos (ex.: sequência quebrada, posição caída), o distintivo pode ser removido, a menos que o produto defina explicitamente o distintivo como "permanente após conquistado". Isso está **a ser definido** por distintivo ou globalmente.

---

## Exibição

- Os distintivos são mostrados em associação ao usuário (ex.: perfil, linha do ranking, criador da previsão). Como e onde é decisão de UX; este doc apenas afirma que os distintivos existem e são atributos no nível do usuário.
