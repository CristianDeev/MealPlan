<?php
require_once __DIR__ . '/../../config/db.php';
require_once __DIR__ . '/../../config/jwt.php';
cors();

if ($_SERVER['REQUEST_METHOD'] !== 'POST') errorResponse('Método no permitido', 405);

$auth   = requireAuth();
$userId = $auth['sub'];
$body   = getBody();

$name       = trim($body['name']       ?? '');
$quantity   = $body['quantity']   ?? 1;
$unit       = trim($body['unit']       ?? 'unidad');
$category   = trim($body['category']   ?? 'otros');
$expires_at = $body['expires_at'] ?? null;

if (!$name) errorResponse('El nombre es requerido');

$db   = getDB();
$stmt = $db->prepare('INSERT INTO fridge_items (user_id, name, quantity, unit, category, expires_at) VALUES (?,?,?,?,?,?)');
$stmt->execute([$userId, $name, $quantity, $unit, $category, $expires_at ?: null]);
$id = $db->lastInsertId();

jsonResponse([
    'item' => [
        'id'         => $id,
        'user_id'    => $userId,
        'name'       => $name,
        'quantity'   => $quantity,
        'unit'       => $unit,
        'category'   => $category,
        'expires_at' => $expires_at,
    ]
]);
