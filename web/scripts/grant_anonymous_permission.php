<?php
use Drupal\user\Entity\Role;

$role = Role::load('anonymous');
if ($role) {
  $role->grantPermission('access content');
  $role->save();
  echo "Granted 'access content' to anonymous.\n";
} else {
  echo "Anonymous role not found.\n";
}
