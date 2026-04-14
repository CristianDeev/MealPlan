<?php
require_once __DIR__ . '/../../config/db.php';
require_once __DIR__ . '/../../config/jwt.php';
cors();

$auth = requireAuth();
$db   = getDB();

// Optional filters from query string
$diet   = $_GET['diet']   ?? 'normal';
$search = $_GET['search'] ?? '';
$filter = $_GET['filter'] ?? 'all'; // all, easy, fast, vegetarian

$where  = [];
$params = [];

if ($diet === 'vegetarian') {
    $where[] = 'r.vegetarian = 1';
}

if ($search) {
    $where[] = '(r.name LIKE ? OR r.name_en LIKE ?)';
    $params[] = "%$search%";
    $params[] = "%$search%";
}

if ($filter === 'easy') {
    $where[] = "r.difficulty = 'easy'";
} elseif ($filter === 'fast') {
    $where[] = 'r.time_min < 20';
} elseif ($filter === 'vegetarian') {
    $where[] = 'r.vegetarian = 1';
}

$whereSQL = $where ? 'WHERE ' . implode(' AND ', $where) : '';

$sql  = "SELECT r.* FROM recipes r $whereSQL ORDER BY r.name ASC";
$stmt = $db->prepare($sql);
$stmt->execute($params);
$recipes = $stmt->fetchAll();

// Get ingredients for each recipe
$ingStmt = $db->prepare('SELECT ingredient_name, quantity, unit FROM recipe_ingredients WHERE recipe_id = ?');
$stepStmt = $db->prepare('SELECT step_text, step_order FROM recipe_steps WHERE recipe_id = ? ORDER BY step_order ASC');

foreach ($recipes as &$recipe) {
    $ingStmt->execute([$recipe['id']]);
    $recipe['ingredients'] = $ingStmt->fetchAll();

    // Steps (if table exists)
    try {
        $stepStmt->execute([$recipe['id']]);
        $steps = $stepStmt->fetchAll();
        $recipe['steps'] = array_column($steps, 'step_text');
    } catch (\Exception $e) {
        $recipe['steps'] = [];
    }

    // Cast types
    $recipe['time_min']      = (int)$recipe['time_min'];
    $recipe['servings']      = (int)$recipe['servings'];
    $recipe['cost_estimate'] = (float)$recipe['cost_estimate'];
    $recipe['vegetarian']    = (bool)$recipe['vegetarian'];
}
unset($recipe);

jsonResponse(['recipes' => $recipes, 'total' => count($recipes)]);
