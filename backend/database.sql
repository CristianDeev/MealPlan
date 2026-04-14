-- ============================================================
--  MealPlan — Esquema completo con datos de ejemplo
--  Importar en phpMyAdmin o MySQL CLI
-- ============================================================

CREATE DATABASE IF NOT EXISTS mealplan
  CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE mealplan;

-- ── Usuarios ──────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS users (
    id            INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    name          VARCHAR(100)        NOT NULL,
    email         VARCHAR(255) UNIQUE NOT NULL,
    password_hash VARCHAR(255)        NOT NULL,
    budget        INT          NOT NULL DEFAULT 200000,
    people_count  TINYINT      NOT NULL DEFAULT 1,
    diet_type     ENUM('normal','vegetarian','glutenFree') DEFAULT 'normal',
    lang          ENUM('es','en') DEFAULT 'es',
    created_at    DATETIME     DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- ── Ingredientes (catálogo global) ────────────────────────────
CREATE TABLE IF NOT EXISTS ingredients (
    id        INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    name      VARCHAR(100) NOT NULL,
    name_en   VARCHAR(100),
    category  ENUM('lacteos','carnes','verduras','granos','frutas','otros') DEFAULT 'otros',
    unit      VARCHAR(20)  DEFAULT 'unidad',
    avg_price DECIMAL(10,2) DEFAULT 0 COMMENT 'Precio promedio por unidad/gr en COP'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- ── Nevera del usuario ────────────────────────────────────────
CREATE TABLE IF NOT EXISTS fridge_items (
    id         INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    user_id    INT UNSIGNED NOT NULL,
    name       VARCHAR(100) NOT NULL,
    quantity   DECIMAL(8,2) NOT NULL DEFAULT 1,
    unit       VARCHAR(20)  NOT NULL DEFAULT 'unidad',
    category   ENUM('lacteos','carnes','verduras','granos','frutas','otros') DEFAULT 'otros',
    expires_at DATE,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- ── Recetas ───────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS recipes (
    id            INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    name          VARCHAR(150) NOT NULL,
    name_en       VARCHAR(150),
    description   TEXT,
    time_min      SMALLINT     NOT NULL DEFAULT 30,
    difficulty    ENUM('easy','medium','hard') DEFAULT 'easy',
    servings      TINYINT      NOT NULL DEFAULT 4,
    cost_estimate DECIMAL(10,2) DEFAULT 0 COMMENT 'Costo por porción en COP',
    vegetarian    TINYINT(1)   DEFAULT 0,
    meal_types    VARCHAR(50)  DEFAULT 'lunch,dinner' COMMENT 'breakfast,lunch,dinner separados por coma'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- ── Ingredientes de cada receta ───────────────────────────────
CREATE TABLE IF NOT EXISTS recipe_ingredients (
    id              INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    recipe_id       INT UNSIGNED NOT NULL,
    ingredient_id   INT UNSIGNED NOT NULL,
    ingredient_name VARCHAR(100) NOT NULL,
    quantity        DECIMAL(8,2) NOT NULL DEFAULT 1,
    unit            VARCHAR(20)  NOT NULL DEFAULT 'unidad',
    FOREIGN KEY (recipe_id)     REFERENCES recipes(id)     ON DELETE CASCADE,
    FOREIGN KEY (ingredient_id) REFERENCES ingredients(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- ── Planes semanales ──────────────────────────────────────────
CREATE TABLE IF NOT EXISTS meal_plans (
    id         INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    user_id    INT UNSIGNED NOT NULL,
    week_start DATE         NOT NULL,
    total_cost DECIMAL(10,2) DEFAULT 0,
    created_at DATETIME     DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- ── Días del plan ─────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS meal_plan_days (
    id         INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    plan_id    INT UNSIGNED NOT NULL,
    day_number TINYINT      NOT NULL COMMENT '1=Lunes...7=Domingo',
    meal_type  ENUM('breakfast','lunch','dinner') NOT NULL,
    recipe_id  INT UNSIGNED NOT NULL,
    FOREIGN KEY (plan_id)   REFERENCES meal_plans(id) ON DELETE CASCADE,
    FOREIGN KEY (recipe_id) REFERENCES recipes(id)    ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- ============================================================
--  SEED DATA — Ingredientes
-- ============================================================
INSERT INTO ingredients (name, name_en, category, unit, avg_price) VALUES
('Arroz',          'Rice',           'granos',  'kg',     3500),
('Pollo',          'Chicken',        'carnes',  'kg',    10000),
('Huevos',         'Eggs',           'lacteos', 'unidad',  500),
('Leche',          'Milk',           'lacteos', 'lt',     3200),
('Harina de maíz', 'Corn flour',     'granos',  'kg',     3000),
('Papa',           'Potato',         'verduras','kg',     2500),
('Cebolla',        'Onion',          'verduras','unidad',  600),
('Tomate',         'Tomato',         'verduras','unidad',  500),
('Ajo',            'Garlic',         'verduras','unidad',  200),
('Zanahoria',      'Carrot',         'verduras','unidad',  400),
('Lentejas',       'Lentils',        'granos',  'kg',     5000),
('Frijoles',       'Beans',          'granos',  'kg',     5500),
('Pasta',          'Pasta',          'granos',  'gr',     4000),
('Carne molida',   'Ground beef',    'carnes',  'kg',    18000),
('Atún en lata',   'Canned tuna',    'carnes',  'unidad', 5000),
('Lechuga',        'Lettuce',        'verduras','unidad', 2000),
('Pimentón',       'Bell pepper',    'verduras','unidad', 1000),
('Espinaca',       'Spinach',        'verduras','paquete',2500),
('Plátano maduro', 'Ripe plantain',  'frutas',  'unidad',  800),
('Yuca',           'Cassava',        'verduras','kg',     3000),
('Mazorca',        'Corn on the cob','verduras','unidad', 1200),
('Cilantro',       'Cilantro',       'verduras','paquete',1000),
('Maíz',           'Corn',           'granos',  'taza',   1500),
('Limón',          'Lemon',          'frutas',  'unidad',  300),
('Mantequilla',    'Butter',         'lacteos', 'gr',     8000);

-- ============================================================
--  SEED DATA — Recetas
-- ============================================================
INSERT INTO recipes (name, name_en, description, time_min, difficulty, servings, cost_estimate, vegetarian, meal_types) VALUES
('Arepas con huevo',         'Arepas with egg',        'Desayuno rápido y nutritivo',            15, 'easy',   2,  2500, 1, 'breakfast'),
('Huevos revueltos',         'Scrambled eggs',         'Proteico y listo en minutos',            12, 'easy',   2,  2000, 1, 'breakfast'),
('Avena con leche',          'Oatmeal',                'Desayuno energizante',                   10, 'easy',   2,  1500, 1, 'breakfast'),
('Arroz con pollo',          'Chicken rice',           'Clásico colombiano',                     35, 'easy',   4,  4500, 0, 'lunch,dinner'),
('Sopa de lentejas',         'Lentil soup',            'Nutritiva y caliente',                   40, 'easy',   4,  2500, 1, 'lunch,dinner'),
('Pasta boloñesa',           'Bolognese pasta',        'Pasta con carne y tomate',               30, 'medium', 3,  5000, 0, 'lunch,dinner'),
('Ensalada de atún',         'Tuna salad',             'Fresca y proteica',                      10, 'easy',   2,  4000, 0, 'lunch,dinner'),
('Frijoles con arroz',       'Rice and beans',         'Combinación perfecta',                   45, 'medium', 4,  3000, 1, 'lunch,dinner'),
('Sancocho de pollo',        'Chicken stew',           'El plato colombiano por excelencia',     60, 'hard',   6,  4500, 0, 'lunch,dinner'),
('Sopa de papa',             'Potato soup',            'Reconfortante y económica',              30, 'easy',   4,  2000, 1, 'lunch,dinner'),
('Arroz con verduras',       'Vegetable rice',         'Colorido y nutritivo',                   25, 'easy',   4,  2000, 1, 'lunch,dinner'),
('Pollo asado con papa',     'Roast chicken',          'Clásico de fin de semana',               50, 'medium', 4,  5500, 0, 'lunch,dinner');

-- ============================================================
--  SEED DATA — Ingredientes por receta
-- ============================================================
-- Arepas con huevo (id=1)
INSERT INTO recipe_ingredients (recipe_id, ingredient_id, ingredient_name, quantity, unit) VALUES
(1,5,'Harina de maíz',1,'taza'),(1,3,'Huevos',2,'unidad'),(1,25,'Mantequilla',1,'cda');

-- Huevos revueltos (id=2)
INSERT INTO recipe_ingredients (recipe_id, ingredient_id, ingredient_name, quantity, unit) VALUES
(2,3,'Huevos',3,'unidad'),(2,11,'Pimentón',0.5,'unidad'),(2,7,'Cebolla',0.5,'unidad'),(2,18,'Espinaca',1,'taza');

-- Avena con leche (id=3)
INSERT INTO recipe_ingredients (recipe_id, ingredient_id, ingredient_name, quantity, unit) VALUES
(3,4,'Leche',1,'taza');

-- Arroz con pollo (id=4)
INSERT INTO recipe_ingredients (recipe_id, ingredient_id, ingredient_name, quantity, unit) VALUES
(4,1,'Arroz',2,'taza'),(4,2,'Pollo',500,'gr'),(4,10,'Zanahoria',1,'unidad'),(4,7,'Cebolla',1,'unidad'),(4,9,'Ajo',3,'unidad');

-- Sopa de lentejas (id=5)
INSERT INTO recipe_ingredients (recipe_id, ingredient_id, ingredient_name, quantity, unit) VALUES
(5,11,'Lentejas',1,'taza'),(5,8,'Tomate',2,'unidad'),(5,7,'Cebolla',1,'unidad'),(5,6,'Papa',2,'unidad'),(5,22,'Cilantro',1,'paquete');

-- Pasta boloñesa (id=6)
INSERT INTO recipe_ingredients (recipe_id, ingredient_id, ingredient_name, quantity, unit) VALUES
(6,13,'Pasta',250,'gr'),(6,14,'Carne molida',300,'gr'),(6,8,'Tomate',3,'unidad'),(6,9,'Ajo',2,'unidad'),(6,7,'Cebolla',1,'unidad');

-- Ensalada de atún (id=7)
INSERT INTO recipe_ingredients (recipe_id, ingredient_id, ingredient_name, quantity, unit) VALUES
(7,15,'Atún en lata',1,'unidad'),(7,16,'Lechuga',1,'unidad'),(7,8,'Tomate',1,'unidad'),(7,23,'Maíz',1,'taza'),(7,24,'Limón',1,'unidad');

-- Frijoles con arroz (id=8)
INSERT INTO recipe_ingredients (recipe_id, ingredient_id, ingredient_name, quantity, unit) VALUES
(8,12,'Frijoles',1,'taza'),(8,1,'Arroz',2,'taza'),(8,19,'Plátano maduro',1,'unidad');

-- Sancocho de pollo (id=9)
INSERT INTO recipe_ingredients (recipe_id, ingredient_id, ingredient_name, quantity, unit) VALUES
(9,2,'Pollo',1,'kg'),(9,6,'Papa',3,'unidad'),(9,20,'Yuca',200,'gr'),(9,21,'Mazorca',2,'unidad'),(9,19,'Plátano maduro',1,'unidad'),(9,22,'Cilantro',1,'paquete');

-- Sopa de papa (id=10)
INSERT INTO recipe_ingredients (recipe_id, ingredient_id, ingredient_name, quantity, unit) VALUES
(10,6,'Papa',4,'unidad'),(10,7,'Cebolla',1,'unidad'),(10,9,'Ajo',2,'unidad'),(10,22,'Cilantro',0.5,'paquete');

-- Arroz con verduras (id=11)
INSERT INTO recipe_ingredients (recipe_id, ingredient_id, ingredient_name, quantity, unit) VALUES
(11,1,'Arroz',2,'taza'),(11,10,'Zanahoria',2,'unidad'),(11,17,'Pimentón',1,'unidad'),(11,23,'Maíz',1,'taza');

-- Pollo asado con papa (id=12)
INSERT INTO recipe_ingredients (recipe_id, ingredient_id, ingredient_name, quantity, unit) VALUES
(12,2,'Pollo',1,'kg'),(12,6,'Papa',4,'unidad'),(12,9,'Ajo',4,'unidad'),(12,7,'Cebolla',1,'unidad');
