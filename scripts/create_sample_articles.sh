#!/usr/bin/env bash

set -euo pipefail

if ! command -v ddev >/dev/null 2>&1; then
  echo "Erro: ddev nao encontrado no PATH."
  echo "Executa este script num ambiente onde o projeto Drupal esteja a correr com ddev."
  exit 1
fi

TMP_PHP="scripts/.create_sample_articles.drush.php"

cleanup() {
  rm -f "$TMP_PHP"
}

trap cleanup EXIT

cat > "$TMP_PHP" <<'PHP'
<?php

use Drupal\Core\File\FileSystemInterface;
use Drupal\file\Entity\File;
use Drupal\media\Entity\Media;
use Drupal\node\Entity\Node;

$articles = [
  [
    'title' => 'Drupal 11.2.2 chegou com hotfix para producao',
    'summary' => 'A release de 26 de junho de 2025 trouxe um hotfix para a linha Drupal 11 e mantem cobertura de seguranca ate junho de 2026.',
    'body' => '<p>O Drupal 11.2.2 foi disponibilizado como hotfix para ambientes de producao, com foco em estabilidade operacional e manutencao segura da linha 11.x. Este tipo de release e particularmente relevante para equipas que trabalham com janelas curtas de manutencao e precisam de aplicar correcoes sem alterar o perfil geral da plataforma.</p><p>Para equipas tecnicas, a recomendacao e validar rapidamente compatibilidades de modulos contribuidos, pipelines de deploy e caches aplicacionais antes de promover a actualizacao para todos os ambientes. Em projetos com Drupal como backoffice editorial, esta rotina reduz risco e preserva continuidade do fluxo de publicacao.</p><p>A cobertura de seguranca da rama 11.x prolonga-se ate junho de 2026, o que reforca a viabilidade da adopcao para stacks que pretendem manter-se na linha principal do core.</p>',
    'palette' => ['#08101d', '#123b8f', '#bfdcff'],
    'eyebrow' => 'Drupal 11.2.2',
  ],
  [
    'title' => 'Drupal 10.5.1 reforca estabilidade da rama 10.x',
    'summary' => 'A actualizacao 10.5.1 consolida a manutencao da linha 10.x com foco em previsibilidade, compatibilidade e operacao segura.',
    'body' => '<p>O Drupal 10.5.1 chega como mais uma actualizacao importante para equipas que continuam na rama 10.x e privilegiam previsibilidade operacional. Em muitos contextos empresariais, a prioridade nao e adoptar imediatamente a linha mais recente, mas sim manter um ecossistema estavel, bem testado e com menor risco de regressao.</p><p>Este tipo de release e relevante para ambientes com forte dependencia de modulos contribuidos, integracoes externas ou ciclos de validacao mais demorados. Ao reforcar a base da linha 10.x, o core permite alongar a vida util da stack enquanto se prepara uma futura transicao para Drupal 11.</p><p>Na pratica, a actualizacao deve ser acompanhada por verificacao de extensoes, testes de regressao editorial e confirmacao do comportamento das rotinas de cache, pesquisa e deploy.</p>',
    'palette' => ['#111827', '#2251c3', '#c8dcff'],
    'eyebrow' => 'Drupal 10.5.1',
  ],
  [
    'title' => 'Drupal CMS 2.0 aposta em Canvas, templates rapidos e AI opcional',
    'summary' => 'A proposta do Drupal CMS combina arranque mais rapido, composicao visual e recursos assistidos sem impor lock-in tecnologico.',
    'body' => '<p>O Drupal CMS 2.0 reforca a orientacao para equipas que querem chegar mais depressa a um resultado publicavel sem abandonar a flexibilidade tipica do ecossistema Drupal. A aposta em Canvas, templates acelerados e capacidades opcionais de inteligencia artificial tenta encurtar o caminho entre instalacao, configuracao e entrega de paginas prontas.</p><p>Para marketing teams e equipas de conteudo, isto traduz-se em menos friccao inicial e maior autonomia para montar experiencias digitais com um nivel mais elevado de qualidade base. Para equipas tecnicas, o valor esta em manter abertura, extensibilidade e possibilidade de controlo fino sobre arquitectura e governanca.</p><p>O ponto central e que a experiencia simplificada nao substitui o Drupal tradicional: funciona antes como uma camada de aceleracao sobre fundamentos robustos.</p>',
    'palette' => ['#201a44', '#6558f5', '#d8d2ff'],
    'eyebrow' => 'Drupal CMS 2.0',
  ],
  [
    'title' => 'Drupal AI promove controlo, governance e flexibilidade open source',
    'summary' => 'A iniciativa Drupal AI posiciona a inteligencia artificial como extensao governavel do CMS e nao como caixa negra fechada.',
    'body' => '<p>O movimento em torno de Drupal AI tem vindo a ganhar relevancia por defender uma integracao de inteligencia artificial mais controlavel, auditavel e alinhada com principios open source. Em vez de impor uma unica tecnologia ou fornecedor, o objectivo e permitir que equipas escolham modelos, fluxos e niveis de automacao de acordo com as suas exigencias de seguranca e governanca.</p><p>Essa abordagem interessa sobretudo a organizacoes com requisitos de revisao humana, proteccao de dados e conformidade interna. Num contexto editorial, a IA pode apoiar sumarios, classificacao, assistencia a escrita e organizacao de conhecimento, desde que continue subordinada a regras claras de aprovacao.</p><p>O valor do Drupal AI nao sta apenas nas features, mas na arquitectura de escolha: integracao flexivel sem perder controlo institucional.</p>',
    'palette' => ['#0f172a', '#0f766e', '#c4fff5'],
    'eyebrow' => 'Drupal AI',
  ],
  [
    'title' => 'Drupal Starshot acelera a experiencia de arranque para novas equipas',
    'summary' => 'A iniciativa Starshot procura reduzir complexidade inicial e tornar o Drupal mais rapido de adoptar por equipas de marketing, produto e agencias.',
    'body' => '<p>O Drupal Starshot foi pensado para atacar um problema historico do ecossistema: a percepcao de que a fase inicial de adopcao exige demasiado conhecimento especializado. A iniciativa procura simplificar esse arranque, tornar o produto mais imediato e aproximar a experiencia inicial das expectativas actuais de equipas de marketing e produto.</p><p>Ao reduzir friccao nas primeiras configuracoes, escolhas de base e montagem de experiencias comuns, Starshot pode funcionar como porta de entrada mais clara para novas implementacoes. Isso interessa tanto a agencias como a equipas internas que precisam de provar valor rapidamente antes de escalar uma plataforma.</p><p>Se for bem executado, o impacto nao sera apenas tecnico. Sera tambem comercial e estrategico, porque melhora a forma como o Drupal se apresenta a novas audiencias.</p>',
    'palette' => ['#10151b', '#2563eb', '#dbeafe'],
    'eyebrow' => 'Starshot',
  ],
  [
    'title' => 'Experience Builder quer simplificar edicao visual sem perder estrutura',
    'summary' => 'O Experience Builder esta a ser desenhado para dar mais autonomia editorial com composicao visual, mantendo compatibilidade com a arquitectura robusta do Drupal.',
    'body' => '<p>O Experience Builder representa uma das tentativas mais relevantes de aproximar o Drupal de experiencias de edicao visual mais modernas, sem quebrar a disciplina estrutural que sempre distinguiu a plataforma. A ambicao nao e apenas adicionar drag and drop, mas criar uma camada de construcao que seja mais intuitiva para equipas editoriais e, ao mesmo tempo, previsivel para equipas tecnicas.</p><p>Esta promessa e importante porque muitas organizacoes precisam de acelerar criacao de landing pages, historias especiais e composicoes modulares sem depender sempre de desenvolvimento adicional. A autonomia editorial cresce quando o sistema visual e flexivel, mas continua ancorado em componentes consistentes.</p><p>Se o Experience Builder conseguir equilibrar liberdade e estrutura, pode tornar-se uma das pecas mais decisivas da evolucao do Drupal nos proximos ciclos.</p>',
    'palette' => ['#191919', '#7c3aed', '#ede9fe'],
    'eyebrow' => 'Experience Builder',
  ],
];

function createSvgImage(array $article, int $index): File {
  $fileSystem = \Drupal::service('file_system');
  $directory = 'public://generated-news';
  $fileSystem->prepareDirectory($directory, FileSystemInterface::CREATE_DIRECTORY | FileSystemInterface::MODIFY_PERMISSIONS);

  $safeTitle = preg_replace('/[^a-z0-9]+/', '-', strtolower($article['title'])) ?: ('article-' . $index);
  $destination = $directory . '/' . $safeTitle . '.svg';
  [$bg, $accent, $light] = $article['palette'];
  $eyebrow = htmlspecialchars($article['eyebrow'], ENT_QUOTES, 'UTF-8');
  $title = htmlspecialchars($article['title'], ENT_QUOTES, 'UTF-8');

  $svg = <<<SVG
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 900" role="img" aria-labelledby="title">
  <title>{$title}</title>
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="{$bg}" />
      <stop offset="55%" stop-color="{$accent}" />
      <stop offset="100%" stop-color="{$light}" />
    </linearGradient>
  </defs>
  <rect width="1600" height="900" fill="url(#bg)" />
  <circle cx="1340" cy="220" r="180" fill="rgba(255,255,255,0.16)" />
  <circle cx="1460" cy="760" r="260" fill="rgba(255,255,255,0.12)" />
  <rect x="86" y="86" width="1428" height="728" rx="42" fill="rgba(8,12,20,0.22)" stroke="rgba(255,255,255,0.2)" />
  <text x="120" y="190" fill="#ffffff" font-family="Helvetica, Arial, sans-serif" font-size="42" font-weight="700">{$eyebrow}</text>
  <text x="120" y="320" fill="#ffffff" font-family="Helvetica, Arial, sans-serif" font-size="92" font-weight="700">{$title}</text>
  <text x="120" y="770" fill="rgba(255,255,255,0.86)" font-family="Helvetica, Arial, sans-serif" font-size="34">Drupal + React editorial demo</text>
</svg>
SVG;

  file_put_contents($fileSystem->realpath($destination), $svg);

  $existing = \Drupal::entityTypeManager()
    ->getStorage('file')
    ->loadByProperties(['uri' => $destination]);

  if ($existing) {
    $file = reset($existing);
    $file->setPermanent();
    $file->save();
    return $file;
  }

  $file = File::create([
    'uri' => $destination,
    'status' => 1,
  ]);
  $file->setPermanent();
  $file->save();

  return $file;
}

function attachImageIfPossible(Node $node, File $file, string $title): void {
  if (!$node->hasField('field_image')) {
    return;
  }

  $definition = $node->getFieldDefinition('field_image');
  $settings = $definition->getSetting('handler_settings');
  $targetType = $definition->getFieldStorageDefinition()->getSetting('target_type');

  if ($targetType === 'file') {
    $node->set('field_image', [
      'target_id' => $file->id(),
      'alt' => $title,
      'title' => $title,
    ]);
    return;
  }

  if ($targetType !== 'media') {
    return;
  }

  $bundle = 'image';
  if (!empty($settings['target_bundles']) && is_array($settings['target_bundles'])) {
    $bundle = array_key_first($settings['target_bundles']) ?: 'image';
  }

  $mediaStorage = \Drupal::entityTypeManager()->getStorage('media');
  $existing = $mediaStorage->loadByProperties([
    'bundle' => $bundle,
    'name' => $title,
  ]);

  if ($existing) {
    $media = reset($existing);
  }
  else {
    $media = Media::create([
      'bundle' => $bundle,
      'name' => $title,
      'status' => 1,
    ]);

    if ($media->hasField('field_media_image')) {
      $media->set('field_media_image', [
        'target_id' => $file->id(),
        'alt' => $title,
        'title' => $title,
      ]);
    }

    $media->save();
  }

  $node->set('field_image', ['target_id' => $media->id()]);
}

foreach ($articles as $index => $article) {
  $existing = \Drupal::entityTypeManager()
    ->getStorage('node')
    ->loadByProperties([
      'type' => 'article',
      'title' => $article['title'],
    ]);

  if ($existing) {
    print "Ja existe artigo com este titulo, a ignorar: {$article['title']}\n";
    continue;
  }

  $file = createSvgImage($article, $index + 1);

  $node = Node::create([
    'type' => 'article',
    'title' => $article['title'],
    'status' => 1,
    'body' => [
      'value' => $article['body'],
      'format' => 'basic_html',
      'summary' => $article['summary'],
    ],
  ]);

  attachImageIfPossible($node, $file, $article['title']);
  $node->save();

  print "Criado node {$node->id()}: {$article['title']}\n";
}
PHP

ddev exec vendor/bin/drush scr /var/www/html/"$TMP_PHP"
