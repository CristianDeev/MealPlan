<?php
require_once __DIR__ . '/../../config/db.php';
require_once __DIR__ . '/../../config/jwt.php';
cors();

if ($_SERVER['REQUEST_METHOD'] !== 'POST') errorResponse('Método no permitido', 405);

$body     = getBody();
$email    = strtolower(trim($body['email'] ?? ''));
$password = $body['password'] ?? '';

if (!$email || !$password) errorResponse('Correo y contraseña son requeridos');

$db   = getDB();
$stmt = $db->prepare('SELECT * FROM users WHERE email = ?');
$stmt->execute([$email]);
$user = $stmt->fetch();

if (!$user || !password_verify($password, $user['password_hash']))
    errorResponse('Correo o contraseña incorrectos', 401);

$token = createJWT(['sub' => $user['id'], 'email' => $user['email']]);

jsonResponse([
    'user' => [
        'id'           => $user['id'],
        'name'         => $user['name'],
        'email'        => $user['email'],
        'budget'       => (int)$user['budget'],
        'people_count' => (int)$user['people_count'],
        'diet_type'    => $user['diet_type'],
        'lang'         => $user['lang'],
    ],
    'token' => $token,
]);
