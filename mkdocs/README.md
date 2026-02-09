# MkDocs – Documentação POC

Documentação do projeto em [MkDocs](https://www.mkdocs.org/).

## Setup

```bash
pip install -r requirements.txt 
```

## Desenvolvimento (servidor com hot reload)

```bash
mkdocs serve
```

Abre em [http://127.0.0.1:8000](http://127.0.0.1:8000).

## Build estático

```bash
mkdocs build
```

Saída em `site/` (ignorado pelo Git).

## Estrutura

- `mkdocs.yml` – configuração do site e navegação
- `docs/` – páginas em Markdown (`.md`)
- `requirements.txt` – dependência `mkdocs`
