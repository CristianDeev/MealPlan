<?php
require_once __DIR__ . '/../../config/db.php';
require_once __DIR__ . '/../../config/jwt.php';
cors();

if ($_SERVER['REQUEST_METHOD'] !== 'POST') errorResponse('Método no permitido', 405);

$body     = getBody();
$name     = trim($body['name'] ?? '');
$email    = strtolower(trim($body['email'] ?? ''));
$password = $body['password'] ?? '';

if (!$name)  errorResponse('El nombre es requerido');
if (!filter_var($email, FILTER_VALIDATE_EMAIL)) errorResponse('Correo inválido');
if (strlen($password) < 6) errorResponse('Mínimo 6 caracteres');

$db = getDB();
$stmt = $db->prepare('SELECT id FROM users WHERE email = ?');
$stmt->execute([$email]);
if ($stmt->fetch()) errorResponse('Este correo ya está registrado');

$hash = password_hash($password, PASSWORD_BCRYPT);
$stmt = $db->prepare('INSERT INTO users (name, email, password_hash, budget, people_count, diet_type, lang) VALUES (?,?,?,200000,1,"normal","es")');
$stmt->execute([$name, $email, $hash]);
$userId = $db->lastInsertId();

$token = createJWT(['sub' => $userId, 'email' => $email]);

jsonResponse([
    'user'  => ['id'=>$userId,'name'=>$name,'email'=>$email,'budget'=>200000,'people_count'=>1,'diet_type'=>'normal','lang'=>'es'],
    'token' => $token,
]);
