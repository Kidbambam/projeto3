News API — Setup rápido
=======================

1) Habilitar o módulo Drupal (ddev + drush):

```bash
ddev exec drush en news_api -y
ddev exec drush cr
```

2) Verificar o endpoint (desenvolvimento local ddev):

```bash
curl -k https://projeto3.ddev.site:8443/api/news
curl -k https://projeto3.ddev.site:8443/api/news/1
```

3) Painel editorial Drupal:

```bash
open https://projeto3.ddev.site:8443/editorial
```

4) Frontend React (dentro da pasta `frontend`):

```bash
cd frontend
npm install
npm run dev
```

Notas:
- O módulo expõe `/api/news` e `/api/news/{id}` com objetos contendo `id`, `title`, `summary`, `body`, `image`, `created`, `changed` e `link`.
- O frontend já foi atualizado para consumir este endpoint em `frontend/src/api.js`.
