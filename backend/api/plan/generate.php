<?php
require_once __DIR__ . '/../../config/db.php';
require_once __DIR__ . '/../../config/jwt.php';
cors();

if ($_SERVER['REQUEST_METHOD'] !== 'POST') errorResponse('Método no permitido', 405);

// Fix Apache/XAMPP header issue
function getAuthToken(): string {
    if (function_exists('getallheaders')) {
        $headers = getallheaders();
        $auth = $headers['Authorization'] ?? $headers['authorization'] ?? '';
        if ($auth) return $auth;
    }
    return $_SERVER['HTTP_AUTHORIZATION']
        ?? $_SERVER['REDIRECT_HTTP_AUTHORIZATION']
        ?? '';
}

$token = getAuthToken();
if (!str_starts_with($token, 'Bearer ')) errorResponse('Unauthorized', 401);
$auth = verifyJWT(substr($token, 7));
if (!$auth) errorResponse('Token inválido o expirado', 401);

$userId = $auth['sub'];
$db     = getDB();

// ── Preferencias del usuario ───────────────────────────────────
$stmt = $db->prepare('SELECT budget, people_count, diet_type FROM users WHERE id = ?');
$stmt->execute([$userId]);
$user = $stmt->fetch();

$budget = (int)($user['budget']       ?? 200000);
$people = (int)($user['people_count'] ?? 1);
$diet   = $user['diet_type'] ?? 'normal';

// ── Ingredientes en la nevera ──────────────────────────────────
$stmt = $db->prepare('SELECT LOWER(name) as name FROM fridge_items WHERE user_id = ? AND (expires_at IS NULL OR expires_at >= CURDATE())');
$stmt->execute([$userId]);
$fridgeNames = array_column($stmt->fetchAll(), 'name');

// ── Todas las recetas filtradas por dieta ─────────────────────
$dietSQL = ($diet === 'vegetarian') ? 'AND r.vegetarian = 1' : '';
$stmt = $db->prepare("
    SELECT r.*, COALESCE(GROUP_CONCAT(ri.ingredient_name SEPARATOR ','), '') as ingredient_names
    FROM recipes r
    LEFT JOIN recipe_ingredients ri ON r.id = ri.recipe_id
    WHERE 1=1 $dietSQL
    GROUP BY r.id
");
$stmt->execute();
$allRecipes = $stmt->fetchAll();

if (empty($allRecipes)) errorResponse('No hay recetas disponibles', 404);

// ── Score por coincidencia con nevera ─────────────────────────
foreach ($allRecipes as &$recipe) {
    $ingNames = $recipe['ingredient_names']
        ? array_map('strtolower', explode(',', $recipe['ingredient_names']))
        : [];
    $matches = 0;
    foreach ($fridgeNames as $fi) {
        foreach ($ingNames as $ing) {
            if (str_contains($ing, $fi) || str_contains($fi, $ing)) {
                $matches++;
                break;
            }
        }
    }
    $recipe['fridge_score'] = $matches;
}
unset($recipe);

// ── Separar por tipo de comida ────────────────────────────────
$byType = ['breakfast' => [], 'lunch' => [], 'dinner' => []];

foreach ($allRecipes as $recipe) {
    $types   = array_map('trim', explode(',', $recipe['meal_types'] ?? ''));
    $matched = false;
    foreach ($types as $type) {
        if (isset($byType[$type])) {
            $byType[$type][] = $recipe;
            $matched = true;
        }
    }
    // Si no tiene tipo definido, agregar a todos
    if (!$matched) {
        foreach ($byType as $type => $_) {
            $byType[$type][] = $recipe;
        }
    }
}

// ── Mezcla aleatoria con prioridad a nevera ───────────────────
foreach ($byType as $type => $pool) {
    $scored   = array_values(array_filter($pool, fn($r) => $r['fridge_score'] > 0));
    $unscored = array_values(array_filter($pool, fn($r) => $r['fridge_score'] === 0));
    shuffle($scored);
    shuffle($unscored);
    $byType[$type] = array_merge($scored, $unscored);
}

// ── Generar 7 días × 3 comidas sin repetir en misma semana ───
$mealTypes = ['breakfast', 'lunch', 'dinner'];
$days      = [];
$totalCost = 0;
$usedIds   = ['breakfast' => [], 'lunch' => [], 'dinner' => []];

for ($day = 1; $day <= 7; $day++) {
    $dayMeals = [];

    foreach ($mealTypes as $type) {
        $pool = $byType[$type];
        if (empty($pool)) continue;

        // Buscar receta no usada esta semana
        $picked = null;
        foreach ($pool as $candidate) {
            if (!in_array($candidate['id'], $usedIds[$type])) {
                $picked = $candidate;
                break;
            }
        }

        // Si todas fueron usadas, reiniciar y tomar la primera
        if (!$picked) {
            $usedIds[$type] = [];
            shuffle($byType[$type]);
            $picked = $byType[$type][0];
        }

        $usedIds[$type][] = $picked['id'];
        $cost             = (float)($picked['cost_estimate'] ?? 0) * $people;
        $totalCost       += $cost;

        $dayMeals[] = [
            'meal_type' => $type,
            'recipe'    => [
                'id'         => (int)$picked['id'],
                'name'       => $picked['name'],
                'name_en'    => $picked['name_en'] ?? $picked['name'],
                'time_min'   => (int)$picked['time_min'],
                'difficulty' => $picked['difficulty'],
                'servings'   => (int)$picked['servings'],
                'cost'       => $cost,
                'vegetarian' => (bool)$picked['vegetarian'],
            ],
        ];
    }

    $days[] = ['day' => $day, 'meals' => $dayMeals];
}

// ── Guardar plan en DB ────────────────────────────────────────
$db->prepare('DELETE FROM meal_plan_days WHERE plan_id IN (SELECT id FROM meal_plans WHERE user_id = ?)')->execute([$userId]);
$db->prepare('DELETE FROM meal_plans WHERE user_id = ?')->execute([$userId]);

$stmt = $db->prepare('INSERT INTO meal_plans (user_id, week_start, total_cost) VALUES (?, CURDATE(), ?)');
$stmt->execute([$userId, $totalCost]);
$planId = $db->lastInsertId();

$stmt = $db->prepare('INSERT INTO meal_plan_days (plan_id, day_number, meal_type, recipe_id) VALUES (?,?,?,?)');
foreach ($days as $day) {
    foreach ($day['meals'] as $meal) {
        $stmt->execute([$planId, $day['day'], $meal['meal_type'], $meal['recipe']['id']]);
    }
}

// ── Generar lista de mercado ──────────────────────────────────
$needed    = [];
$ingStmt   = $db->prepare('
    SELECT ri.ingredient_name, ri.quantity, ri.unit, i.category, i.avg_price
    FROM recipe_ingredients ri
    LEFT JOIN ingredients i ON LOWER(i.name) = LOWER(ri.ingredient_name)
    WHERE ri.recipe_id = ?
');

foreach ($days as $day) {
    foreach ($day['meals'] as $meal) {
        $ingStmt->execute([$meal['recipe']['id']]);
        $ings = $ingStmt->fetchAll();

        foreach ($ings as $ing) {
            $ingLower = strtolower($ing['ingredient_name']);

            // Verificar si ya está en la nevera
            $inFridge = false;
            foreach ($fridgeNames as $fi) {
                if (str_contains($ingLower, $fi) || str_contains($fi, $ingLower)) {
                    $inFridge = true;
                    break;
                }
            }

            if (!$inFridge) {
                $qty  = (float)$ing['quantity'] * $people;
                $cost = (float)($ing['avg_price'] ?? 2000) * (float)$ing['quantity'] * $people;

                if (isset($needed[$ingLower])) {
                    $needed[$ingLower]['quantity']       += $qty;
                    $needed[$ingLower]['estimated_cost'] += $cost;
                } else {
                    $needed[$ingLower] = [
                        'name'           => $ing['ingredient_name'],
                        'quantity'       => $qty,
                        'unit'           => $ing['unit'],
                        'category'       => $ing['category'] ?? 'otros',
                        'estimated_cost' => $cost,
                    ];
                }
            }
        }
    }
}

// ── Respuesta final ───────────────────────────────────────────
jsonResponse([
    'plan' => [
        'id'         => (int)$planId,
        'days'       => $days,
        'total_cost' => $totalCost,
    ],
    'shoppingList' => array_values($needed),
]);
