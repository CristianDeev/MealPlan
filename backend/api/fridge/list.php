<?php
// backend/api/fridge/list.php
require_once __DIR__ . '/../../config/db.php';
require_once __DIR__ . '/../../config/jwt.php';
cors();

$auth   = requireAuth();
$userId = $auth['sub'];
$db     = getDB();

$stmt = $db->prepare('SELECT * FROM fridge_items WHERE user_id = ? ORDER BY expires_at ASC, created_at DESC');
$stmt->execute([$userId]);
$items = $stmt->fetchAll();

jsonResponse(['items' => $items]);
