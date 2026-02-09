# Grupos

Este documento define o que são **grupos** e como se relacionam com previsões e rankings. Não descreve UI ou telas.

---

## Definição

Um **grupo** é um conjunto nomeado de usuários. Os grupos servem para:

- **Delimitar visibilidade** — Previsões podem ser **privadas** para um grupo, então só membros do grupo podem ver e participar.
- **Contexto social** — Os usuários podem ver a quais grupos pertencem e quantos membros e previsões ativas cada grupo tem.
- **Rankings (opcional)** — Leaderboards podem ser restritos a um grupo (ver [Rankings](rankings.md)).

---

## Propriedades

Um grupo tem pelo menos:

- **Identificador** — Id único.
- **Nome** — Nome de exibição (ex.: "Tech Nerds", "Sports Crew").
- **Número de membros** — Quantidade de usuários no grupo.
- **Previsões ativas** — Quantidade de previsões atualmente ativas que pertencem a este grupo (ou são visíveis só para este grupo). Pode ser valor em cache ou calculado.

Avatar ou imagem são detalhes de exibição; o conceito de produto só exige que o grupo possa ser identificado e descrito pelo acima.

---

## Relação com previsões

- Quando uma previsão é **privada**, ela está associada a **um grupo** (via `groupId` ou equivalente). Só membros desse grupo podem ver a previsão e apostar.
- Quando uma previsão é **pública**, ela não está vinculada a um grupo para visibilidade; é visível a todos os usuários.
- Uma previsão pertence a no máximo um grupo. Ela não pode estar "em" vários grupos para visibilidade.

---

## Membros

- **Quem pode estar em um grupo** — Usuários são adicionados por algum mecanismo (convite, pedido de entrada ou entrada aberta). As regras exatas (quem pode convidar, quem aprova, se há tamanho máximo) estão **a ser definidas** para o MVP ou uma versão futura.
- **Sair do grupo** — Se o usuário pode sair e o que acontece com as apostas passadas em previsões só do grupo está **a ser definido** (ex.: apostas permanecem válidas; usuário só perde acesso a novo conteúdo do grupo).

---

## Criação e administração

- **Quem pode criar um grupo** — **A ser definido** (ex.: qualquer usuário, ou restrito).
- **Papéis de admin / moderador** — O MVP não define admins ou moderadores de grupo neste documento; se existirem, suas permissões (ex.: remover membros, excluir grupo, atribuir criador de previsão) devem ser documentadas separadamente.
