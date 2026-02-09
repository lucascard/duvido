# Não-objetivos

Limites explícitos do produto atual. Estão **fora do escopo** a menos que sejam revisitados.

## Dinheiro real ou valor no mundo real

- Sem apostas com dinheiro real.
- Sem conversão de pontos do app em dinheiro ou valor externo.
- Sem entrada paga em previsões.

## Resolução automatizada

- Sem resolução automática baseada em APIs, oráculos ou feeds externos no MVP.
- A resolução é manual: o criador (ou um papel designado) encerra a previsão e escolhe a opção vencedora.

## Camada social rica (MVP)

- Sem chat em tempo real ou presença além do necessário para previsões e comentários.
- Sem algoritmo de feed; a ordenação pode ser simples (ex.: cronológica ou por data de encerramento).
- Sem grafo social obrigatório (ex.: “amigos”) para os fluxos centrais; grupos são opcionais.

## Gamificação completa

- Distintivos e rankings existem, mas o conjunto exato de distintivos e regras de recompensa pode ser incompleto ou placeholder.
- Sem temporadas, ligas ou torneios na definição do MVP, salvo adição explícita depois.

## Multi-idioma e acessibilidade (escopo da documentação)

- Esta documentação não define requisitos de i18n ou a11y; isso fica em especificações separadas. O produto deve permanecer compreensível e utilizável, mas padrões detalhados não são especificados aqui.

## Backend e persistência (MVP atual)

- O MVP atual é apenas client-side com dados mockados. Backend real, autenticação e persistência não fazem parte do escopo do MVP “entregue” descrito na documentação; a documentação descreve o produto **pretendido** para que, quando o backend for construído, as regras estejam claras.

Veja [ADR-002: MVP client-side](../decisions/adr-002-client-side-mvp.md) para a decisão de lançar primeiro sem backend.
