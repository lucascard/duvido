# Princípios de produto

Estes princípios guiam as decisões de produto e design do PredictR.

## 1. Sem dinheiro real

Todo valor no app é virtual. As previsões são resolvidas apenas com pontos. Isso mantém o produto como jogo e evita regulação de apostas e risco com dinheiro real. Veja [ADR-001: Sem dinheiro real](../decisions/adr-001-no-real-money.md).

## 2. Resolução controlada pelo criador

Quem cria a previsão é responsável por encerrá-la e declarar o resultado vencedor. Isso mantém o MVP simples e evita dependência de feeds externos ou oráculos. Confiança e abuso são tratados por regras de produto e comunidade (ex.: denúncia), não por código no MVP.

## 3. Clareza em vez de complexidade

- Os tipos de previsão são limitados (sim/não e múltipla escolha).
- A visibilidade é binária: pública ou privada (grupo).
- Os fluxos (criar, apostar, encerrar, ver ranking) são curtos e compreensíveis.

Na dúvida, preferimos uma regra clara a muitas exceções.

## 4. Mobile-first

A experiência principal é no celular. A documentação e os fluxos são escritos para que a jornada principal funcione em tela pequena e com toque. Desktop pode ser suportado, mas não é a referência.

## 5. Documentação como fonte da verdade

As regras e fluxos de produto ficam nesta documentação. O código implementa (ou implementará) essas regras; quando os dois divergirem, a documentação define a intenção e o código deve ser atualizado, ou a documentação após decisão explícita de produto.
