<?php
require_once __DIR__ . '/../../config/db.php';
require_once __DIR__ . '/../../config/jwt.php';
cors();

if ($_SERVER['REQUEST_METHOD'] !== 'POST') errorResponse('Método no permitido', 405);

$auth   = requireAuth();
$userId = $auth['sub'];
$body   = getBody();
$id     = (int)($body['id'] ?? 0);

if (!$id) errorResponse('ID requerido');

$db   = getDB();
$stmt = $db->prepare('DELETE FROM fridge_items WHERE id = ? AND user_id = ?');
$stmt->execute([$id, $userId]);

jsonResponse(['ok' => true]);
