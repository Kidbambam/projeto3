Local development setup (Drupal backend + React frontend)

1) Requisitos
- ddev (recomendado) ou Docker/Docker Compose

2) Usando ddev (recomendado)

Configurar o projeto (apenas na primeira vez):

```bash
cd /path/to/projeto3
ddev config --project-type=drupal10 --docroot=web --project-name=projeto3
```

Iniciar o ambiente ddev:

```bash
ddev start
```

Instalar dependências PHP (se necessário):

```bash
ddev composer install
```

Instalar o site via browser: abra http://localhost:8888 e execute o instalador do Drupal.

Habilitar JSON:API via Drush (dentro do container web):

```bash
ddev ssh
vendor/bin/drush en jsonapi -y
exit
```

3) Rodando o frontend

Opções:
- Rodar localmente no host (recomendado para desenvolvimento):

```bash
cd frontend
cp .env.example .env.development
npm install
npm run dev
```

Defina no `frontend/.env.development`:

```bash
VITE_DRUPAL_URL=http://localhost:8888
VITE_PROXY_TARGET=http://localhost:8888
VITE_PROXY_SECURE=false
```

Para ddev, use:

```bash
VITE_DRUPAL_URL=https://projeto3.ddev.site:8443
VITE_PROXY_TARGET=https://projeto3.ddev.site:8443
VITE_PROXY_SECURE=false
```

- Ou usar um container/node: execute o dev server separadamente se preferir.

4) CORS e permissões

- Para permitir que o frontend acesse a API, edite `web/sites/default/services.yml` e adicione `cors.config` permitindo `http://localhost:5173` (ou a origem do seu dev server).
- Garanta que `Anonymous` tenha permissão para ver conteúdo publicado (Admin > People > Permissions).

5) Habilitar tipo `Article` e criar conteúdo

- Crie um content type `Article` em Admin > Structure > Content types e publique alguns nodes para testar.

6) Observações
- O ddev monta seu diretório de projeto automaticamente; preserve `web` com os arquivos do Drupal.
- O frontend atual consome o módulo custom `news_api` em `/api/news`, não depende de `jsonapi` para listar notícias.
- Em Docker Compose, o browser acede ao Drupal por `http://localhost:8888`, mas o proxy do Vite dentro do contentor deve apontar para `http://drupal`.
- Se quiser, eu posso criar automaticamente a config do tipo `Article` e nodes de exemplo via Drush/config export.
