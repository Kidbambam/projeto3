News API
========

Este módulo fornece dois endpoints simples para o frontend React:

- `/api/news` — lista de artigos publicados (array JSON)
- `/api/news/{id}` — artigo individual
- `/editorial` — painel editorial para administração do Drupal

Instalação rápida (ddev/local):

1. Habilitar o módulo: `drush en news_api -y` ou via UI de administração
2. Executar updates caso o módulo já estivesse instalado: `drush updb -y`
3. Limpar cache: `drush cr`
4. Aceder a `https://projeto3.ddev.site:8443/api/news`
5. Aceder a `https://projeto3.ddev.site:8443/editorial` com utilizador administrador

O endpoint devolve objetos com `id`, `title`, `summary`, `body`, `image`, `created`, `changed`, `link`.

Ao instalar ou atualizar o módulo, ele garante automaticamente:

- tipo de conteúdo `Article`
- campo `body`
- campo `field_summary`
- campo `field_image`
- configuração base de formulário e visualização
- três notícias de exemplo, caso ainda não existam artigos publicados
