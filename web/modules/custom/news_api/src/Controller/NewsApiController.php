<?php

namespace Drupal\news_api\Controller;

use Drupal\Core\Controller\ControllerBase;
use Drupal\Core\Url;
use Symfony\Component\HttpFoundation\JsonResponse;

/**
 * Simple controller exposing Article nodes as a compact JSON feed.
 */
class NewsApiController extends ControllerBase {

  /**
   * List published article nodes.
   */
  public function list() {
    $storage = \Drupal::entityTypeManager()->getStorage('node');
    $ids = $storage->getQuery()
      ->condition('type', 'article')
      ->condition('status', 1)
      ->sort('created', 'DESC')
      ->accessCheck(TRUE)
      ->execute();

    $nodes = $storage->loadMultiple($ids);
    $data = [];

    foreach ($nodes as $node) {
      $data[] = $this->normalizeArticle($node);
    }

    return new JsonResponse($data);
  }

  /**
   * Single article by ID.
   */
  public function item($id) {
    $node = \Drupal::entityTypeManager()->getStorage('node')->load($id);
    if (!$node || $node->getType() !== 'article' || !$node->isPublished()) {
      return new JsonResponse(['error' => 'Not found'], 404);
    }

    return new JsonResponse($this->normalizeArticle($node));
  }

  /**
   * Editorial dashboard for Drupal administrators and editors.
   */
  public function editorialDashboard() {
    $request = \Drupal::request();
    $base_url = $request->getSchemeAndHttpHost();

    return [
      '#theme' => 'news_api_editorial_dashboard',
      '#attached' => [
        'library' => [
          'news_api/editorial_dashboard',
        ],
      ],
      '#intro' => $this->t('Use o Drupal como backoffice editorial para gerir notícias e disponibilizá-las ao frontend React.'),
      '#quick_links' => [
        [
          'title' => $this->t('Criar notícia'),
          'description' => $this->t('Abrir o formulário de criação do tipo de conteúdo Article.'),
          'url' => Url::fromUri('internal:/node/add/article')->toString(),
        ],
        [
          'title' => $this->t('Gerir conteúdos'),
          'description' => $this->t('Ver, publicar e editar notícias existentes.'),
          'url' => Url::fromUri('internal:/admin/content')->toString(),
        ],
        [
          'title' => $this->t('Gerir ficheiros'),
          'description' => $this->t('Consultar imagens carregadas e reutilizáveis nas notícias.'),
          'url' => Url::fromUri('internal:/admin/content/files')->toString(),
        ],
      ],
      '#integration_links' => [
        [
          'title' => $this->t('API de notícias'),
          'description' => $this->t('Endpoint principal consumido pelo frontend React.'),
          'url' => $base_url . '/api/news',
        ],
        [
          'title' => $this->t('Frontend React'),
          'description' => $this->t('Aplicação pública que consome as notícias do Drupal.'),
          'url' => 'http://localhost:5173',
        ],
        [
          'title' => $this->t('Ver site Drupal'),
          'description' => $this->t('Abrir o frontend nativo do Drupal para revisão editorial.'),
          'url' => $base_url,
        ],
      ],
    ];
  }

  /**
   * Resolve an image url for a node. Supports file or media referenced images.
   */
  protected function resolveImageUrl($node) {
    if ($node->hasField('field_image') && !$node->get('field_image')->isEmpty()) {
      $field = $node->get('field_image')->first();
      $entity = $field->entity;
      if ($entity) {
        if ($entity->getEntityTypeId() === 'file') {
          $uri = $entity->getFileUri();
          return \Drupal::service('file_url_generator')->generateAbsoluteString($uri);
        }

        if ($entity->getEntityTypeId() === 'media' && $entity->hasField('field_media_image') && !$entity->get('field_media_image')->isEmpty()) {
          $file = $entity->get('field_media_image')->entity;
          if ($file) {
            $uri = $file->getFileUri();
            return \Drupal::service('file_url_generator')->generateAbsoluteString($uri);
          }
        }
      }
    }

    return NULL;
  }

  /**
   * Build a stable payload for the React frontend.
   */
  protected function normalizeArticle($node) {
    $nid = (int) $node->id();
    $body = '';
    if ($node->hasField('body') && !$node->get('body')->isEmpty()) {
      $body = $node->get('body')->value;
    }

    $summary = '';
    if ($node->hasField('field_summary') && !$node->get('field_summary')->isEmpty()) {
      $summary = trim($node->get('field_summary')->value);
    }
    elseif ($body !== '') {
      $summary = trim($node->get('body')->summary ?: substr(strip_tags($body), 0, 160));
    }

    return [
      'id' => $nid,
      'title' => $node->getTitle(),
      'summary' => $summary,
      'body' => $body,
      'image' => $this->resolveImageUrl($node),
      'created' => date(\DateTime::ATOM, $node->getCreatedTime()),
      'changed' => date(\DateTime::ATOM, $node->getChangedTime()),
      'link' => \Drupal\Core\Url::fromRoute('entity.node.canonical', ['node' => $nid], ['absolute' => TRUE])->toString(),
    ];
  }

}
