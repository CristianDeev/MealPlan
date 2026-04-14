<?php
require_once __DIR__ . '/../../config/db.php';
require_once __DIR__ . '/../../config/jwt.php';
cors();

if ($_SERVER['REQUEST_METHOD'] !== 'POST') errorResponse('Método no permitido', 405);

$auth   = requireAuth();
$userId = $auth['sub'];
$body   = getBody();

$budget       = (int)($body['budget']       ?? 200000);
$people_count = (int)($body['people_count'] ?? 1);
$diet_type    = $body['diet_type'] ?? 'normal';
$lang         = $body['lang']      ?? 'es';

$db = getDB();
$stmt = $db->prepare('UPDATE users SET budget=?, people_count=?, diet_type=?, lang=? WHERE id=?');
$stmt->execute([$budget, $people_count, $diet_type, $lang, $userId]);

jsonResponse(['ok' => true]);
