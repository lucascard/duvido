# Publicar no GitHub Pages

Como colocar esta documentação no ar usando **GitHub Pages**.

---

## 1. Ativar o GitHub Pages no repositório

1. No GitHub, abra o repositório (ex.: `seu-usuario/duvido`).
2. Vá em **Settings** → **Pages** (menu lateral).
3. Em **Build and deployment**:
   - **Source:** escolha **GitHub Actions**.

Não é necessário escolher branch nem pasta; o workflow faz o deploy.

---

## 2. (Opcional) Ajustar URL no MkDocs

Se quiser links canônicos e “Editar no GitHub” corretos, edite o `mkdocs.yml` na raiz da pasta `mkdocs` e descomente/ajuste:

```yaml
repo_url: https://github.com/SEU_USUARIO/duvido
site_url: https://SEU_USUARIO.github.io/duvido/
```

Substitua `SEU_USUARIO` pelo seu usuário do GitHub (e `duvido` pelo nome do repositório, se for outro).

---

## 3. Enviar o código e aguardar o deploy

1. Faça commit e push do projeto (incluindo a pasta `mkdocs` e o workflow em `.github/workflows/deploy-docs.yml`).
2. O workflow **Deploy docs to GitHub Pages** roda em todo push na branch `main` que altere algo em `mkdocs/` ou no próprio workflow.
3. Depois que o job **deploy** terminar, a documentação estará em:

   **https://SEU_USUARIO.github.io/duvido/**

(Substitua pelo seu usuário e nome do repositório.)

---

## 4. Rodar o deploy manualmente

Em **Actions** → **Deploy docs to GitHub Pages** → **Run workflow** você pode disparar o deploy manualmente mesmo sem mudanças em `mkdocs/`.

---

## Resumo

| Passo | O que fazer |
|-------|-------------|
| 1 | Settings → Pages → Source: **GitHub Actions** |
| 2 | (Opcional) Ajustar `repo_url` e `site_url` no `mkdocs.yml` |
| 3 | Push na `main` (com alterações em `mkdocs/` ou no workflow) |
| 4 | Acessar `https://SEU_USUARIO.github.io/duvido/` |

Se a página não aparecer, confira em **Actions** se o workflow concluiu sem erros e se o ambiente **github-pages** existe (ele é criado automaticamente ao ativar Pages com GitHub Actions).
