<?php

/**
 * Raspberry Pi Docker deployment settings.
 *
 * This file is loaded only when DRUPAL_DEPLOYMENT=raspberry is set.
 */

$databases['default']['default'] = [
  'database' => getenv('DRUPAL_DB_NAME') ?: 'drupal',
  'username' => getenv('DRUPAL_DB_USER') ?: 'drupal',
  'password' => getenv('DRUPAL_DB_PASSWORD') ?: 'drupal',
  'prefix' => '',
  'host' => getenv('DRUPAL_DB_HOST') ?: '192.168.1.207',
  'port' => getenv('DRUPAL_DB_PORT') ?: '3306',
  'namespace' => 'Drupal\\mysql\\Driver\\Database\\mysql',
  'driver' => 'mysql',
];

$settings['trusted_host_patterns'] = [
  '^192\.168\.1\.205$',
  '^localhost$',
];

$settings['file_private_path'] = getenv('DRUPAL_PRIVATE_FILES') ?: '/var/www/private';

if ($hash_salt = getenv('DRUPAL_HASH_SALT')) {
  $settings['hash_salt'] = $hash_salt;
}
