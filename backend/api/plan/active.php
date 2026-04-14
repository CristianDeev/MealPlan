<?php
require_once __DIR__ . '/../../config/db.php';
require_once __DIR__ . '/../../config/jwt.php';
cors();

$auth   = requireAuth();
$userId = $auth['sub'];
$db     = getDB();

// Get latest plan
$stmt = $db->prepare('SELECT * FROM meal_plans WHERE user_id = ? ORDER BY created_at DESC LIMIT 1');
$stmt->execute([$userId]);
$plan = $stmt->fetch();

if (!$plan) jsonResponse(['plan' => null, 'shoppingList' => []]);

$people = (int)($db->query("SELECT people_count FROM users WHERE id = $userId")->fetchColumn());

// Get days + meals + recipes
$stmt = $db->prepare('
    SELECT mpd.day_number, mpd.meal_type, r.id, r.name, r.name_en, r.time_min, r.difficulty, r.servings, r.cost_estimate, r.vegetarian
    FROM meal_plan_days mpd
    JOIN recipes r ON mpd.recipe_id = r.id
    WHERE mpd.plan_id = ?
    ORDER BY mpd.day_number, FIELD(mpd.meal_type,"breakfast","lunch","dinner")
');
$stmt->execute([$plan['id']]);
$rows = $stmt->fetchAll();

$days = [];
foreach ($rows as $row) {
    $d = $row['day_number'];
    if (!isset($days[$d])) $days[$d] = ['day' => $d, 'meals' => []];
    $days[$d]['meals'][] = [
        'meal_type' => $row['meal_type'],
        'recipe'    => [
            'id'         => $row['id'],
            'name'       => $row['name'],
            'name_en'    => $row['name_en'],
            'time_min'   => (int)$row['time_min'],
            'difficulty' => $row['difficulty'],
            'servings'   => (int)$row['servings'],
            'cost'       => (float)$row['cost_estimate'] * $people,
            'vegetarian' => (bool)$row['vegetarian'],
        ],
    ];
}

// Rebuild shopping list
$fridgeStmt = $db->prepare('SELECT LOWER(name) as name FROM fridge_items WHERE user_id = ? AND (expires_at IS NULL OR expires_at >= CURDATE())');
$fridgeStmt->execute([$userId]);
$fridgeNames = array_column($fridgeStmt->fetchAll(), 'name');

$needed = [];
$ingStmt = $db->prepare('SELECT ri.*, i.category, i.avg_price FROM recipe_ingredients ri JOIN ingredients i ON ri.ingredient_id = i.id WHERE ri.recipe_id = ?');

foreach ($rows as $row) {
    $ingStmt->execute([$row['id']]);
    foreach ($ingStmt->fetchAll() as $ing) {
        $key = strtolower($ing['ingredient_name']);
        $inFridge = false;
        foreach ($fridgeNames as $fi) {
            if (str_contains($fi, $key) || str_contains($key, $fi)) { $inFridge = true; break; }
        }
        if (!$inFridge) {
            if (!isset($needed[$key])) {
                $needed[$key] = ['name' => $ing['ingredient_name'], 'quantity' => $ing['quantity'] * $people, 'unit' => $ing['unit'], 'category' => $ing['category'], 'estimated_cost' => ($ing['avg_price'] ?? 0) * $ing['quantity'] * $people];
            } else {
                $needed[$key]['quantity'] += $ing['quantity'] * $people;
                $needed[$key]['estimated_cost'] += ($ing['avg_price'] ?? 0) * $ing['quantity'] * $people;
            }
        }
    }
}

jsonResponse([
    'plan'         => ['id' => $plan['id'], 'days' => array_values($days), 'total_cost' => (float)$plan['total_cost']],
    'shoppingList' => array_values($needed),
]);
