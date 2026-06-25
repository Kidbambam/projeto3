<?php
use Drupal\node\Entity\Node;

for ($i = 1; $i <= 3; $i++) {
  $title = 'Artigo de exemplo ' . $i;
  $body = 'Conteúdo de exemplo para o artigo ' . $i . '. Gerado por script.';

  $node = Node::create([
    'type' => 'article',
    'title' => $title,
    'body' => [
      'value' => $body,
      'format' => 'basic_html',
    ],
    'status' => 1,
  ]);

  $node->save();
  echo "Created node: " . $node->id() . "\n";
}

echo "Done.\n";
