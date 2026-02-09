# PredictR — Documentação de produto

Esta é a **documentação de produto** do PredictR: um MVP mobile-first para criar e participar de previsões com pontos virtuais, rankings e grupos opcionais.

Use esta documentação para entender **conceitos, regras, fluxos e decisões de produto** — não detalhes de UI ou implementação. Ela foi escrita para continuar válida mesmo que a implementação do front-end mude.

---

## Como usar esta documentação

| Seção | Objetivo |
|--------|--------|
| **Visão** | Visão geral do produto, princípios, não-objetivos e glossário dos termos centrais. |
| **Regras do jogo** | Definições e regras: o que é uma previsão, ciclo de vida, pontos, rankings, grupos, distintivos. |
| **Fluxos** | Fluxos ponta a ponta: onboarding, criar previsão, fazer aposta, encerrar previsão, ver ranking. |
| **FAQ** | Perguntas gerais e casos de borda. |
| **Decisões** | Registros de decisão de arquitetura (ADRs) para escolhas importantes de produto e técnica. |

---

## Links rápidos

- [Visão geral](vision/overview.md) — O que é o PredictR e por que existe
- [Glossário](vision/glossary.md) — Definições de Previsão, Pool, Sequência, Acurácia, Distintivo, Grupo etc.
- [Previsões](game-rules/predictions.md) — O que é uma previsão e quem pode criar
- [Ciclo de vida da previsão](game-rules/prediction-lifecycle.md) — Estados (ativo, encerrado, resolvido) e transições
- [Sistema de pontos](game-rules/points-system.md) — Filosofia e regras dos pontos virtuais

---

## Build e visualização local

Na pasta `mkdocs`:

```bash
pip install -r requirements.txt
mkdocs serve
```

Acesse **http://127.0.0.1:8000** para ler a documentação.
