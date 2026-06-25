# Frontend React

Este frontend consome as notícias publicadas no Drupal através do webservice:

- `/api/news`
- `/api/news/{id}`

## Desenvolvimento local

1. Copiar `frontend/.env.example` para `frontend/.env.development` se ainda não existir
2. Definir:
   - `VITE_DRUPAL_URL` com o URL público do Drupal visível no browser
   - `VITE_PROXY_TARGET` com o alvo que o Vite deve usar para proxy local
   - `VITE_PROXY_SECURE=false` para certificados locais autoassinados como `ddev`
3. Garantir que o Drupal está acessível nesse endereço
3. Executar:

```bash
npm install
npm run dev
```

Exemplos:

- ddev:
  - `VITE_DRUPAL_URL=https://projeto3.ddev.site:8443`
  - `VITE_PROXY_TARGET=https://projeto3.ddev.site:8443`
  - `VITE_PROXY_SECURE=false`
- Docker Compose:
  - `VITE_DRUPAL_URL=http://localhost:8888`
  - `VITE_PROXY_TARGET=http://drupal`
  - `VITE_PROXY_SECURE=false`

O Vite faz proxy de `/api` para o Drupal, o que evita problemas de CORS e certificados locais durante o desenvolvimento.

## Build

```bash
npm run build
```
