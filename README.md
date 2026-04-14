<div align="center">

```
███╗   ███╗███████╗ █████╗ ██╗     ██████╗ ██╗      █████╗ ███╗   ██╗
████╗ ████║██╔════╝██╔══██╗██║     ██╔══██╗██║     ██╔══██╗████╗  ██║
██╔████╔██║█████╗  ███████║██║     ██████╔╝██║     ███████║██╔██╗ ██║
██║╚██╔╝██║██╔══╝  ██╔══██║██║     ██╔═══╝ ██║     ██╔══██║██║╚██╗██║
██║ ╚═╝ ██║███████╗██║  ██║███████╗██║     ███████╗██║  ██║██║ ╚████║
╚═╝     ╚═╝╚══════╝╚═╝  ╚═╝╚══════╝╚═╝     ╚══════╝╚═╝  ╚═╝╚═╝  ╚═══╝
```

### Come bien, gasta menos — Eat well, spend less 🍽️

<br/>

[![React](https://img.shields.io/badge/React-18.3-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-5.4-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)
[![TailwindCSS](https://img.shields.io/badge/Tailwind-3.4-38BDF8?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![PHP](https://img.shields.io/badge/PHP-8.1-777BB4?style=for-the-badge&logo=php&logoColor=white)](https://php.net/)
[![MySQL](https://img.shields.io/badge/MySQL-8.0-4479A1?style=for-the-badge&logo=mysql&logoColor=white)](https://mysql.com/)
[![i18n](https://img.shields.io/badge/i18next-ES%2FEN-26A69A?style=for-the-badge)](https://www.i18next.com/)
[![License](https://img.shields.io/badge/License-MIT-22c55e?style=for-the-badge)](LICENSE)

<br/>

> App web fullstack que resuelve el problema real de **comer bien con poco presupuesto**.  
> El usuario ingresa su presupuesto, los ingredientes que tiene en casa y cuántas personas son —  
> la app genera automáticamente un plan de comidas para 7 días optimizando costo y variedad.

<br/>

</div>

---

## ✦ ¿Qué problema resuelve?

Los estudiantes y personas con presupuesto ajustado enfrentan tres problemas a diario:

- 💸 **Gastan más de lo que deberían** en comida por falta de planificación
- 🗑️ **Desperdician ingredientes** porque compran sin saber qué van a cocinar
- 🤔 **No saben qué hacer de comer** con lo que tienen disponible

**MealPlan** resuelve los tres: genera un plan semanal inteligente que prioriza los ingredientes que ya tienes, calcula exactamente qué te falta comprar y te mantiene dentro del presupuesto.

---

## ✦ Demo

```
┌─────────────────────────────────────────────────────────────┐
│  🌿 MealPlan                              Buenas tardes 👋  │
├──────────────────┬──────────────────────────────────────────┤
│  🏠 Inicio       │  Balance semanal                        │
│  📅 Mi Plan      │  ┌────────────────────────────────────┐ │
│  🧊 Mi Nevera    │  │  Presupuesto    $200,000            │ │
│  🛒 Mercado      │  │  Gastado        $87,450    ████░░░  │ │
│  📖 Recetas      │  │  Disponible     $112,550            │ │
│  👤 Perfil       │  └────────────────────────────────────┘ │
│                  │                                          │
│                  │  Comidas de hoy — Martes                │
│                  │  🌅 Desayuno  Changua con huevo         │
│                  │  ☀️  Almuerzo  Arroz con pollo          │
│                  │  🌙 Cena      Crema de espinacas        │
└──────────────────┴──────────────────────────────────────────┘
```

---

## ✦ Funcionalidades

### 🧠 Algoritmo de planificación inteligente
- Genera **7 días × 3 comidas** (desayuno, almuerzo, cena)
- Prioriza recetas que usan ingredientes que ya tienes en la nevera
- Evita repetir la misma receta dentro de la semana
- Respeta el tipo de dieta configurado (normal, vegetariana, sin gluten)
- Mezcla aleatoria en cada regeneración para máxima variedad

### 🧊 Mi Nevera
- Registra ingredientes con nombre, cantidad, unidad y fecha de vencimiento
- Alertas visuales de ingredientes próximos a vencer (≤ 3 días)
- Filtro por categoría: lácteos, carnes, verduras, granos, frutas
- El algoritmo cruza la nevera con los ingredientes de cada receta

### 🛒 Lista de mercado automática
- Calcula exactamente qué ingredientes te faltan para el plan semanal
- Agrupa por categoría para facilitar la compra
- Muestra costo estimado total vs presupuesto disponible
- Exporta a **PDF profesional** con un clic
- Barra de progreso visual del gasto vs presupuesto

### 📖 Biblioteca de recetas (210+)
- **68 desayunos**, **75 almuerzos**, **67 cenas** colombianas y latinoamericanas
- Filtros por: dificultad, tiempo de preparación, tipo (desayuno/almuerzo/cena), vegetariana
- Búsqueda en tiempo real por nombre
- Modal detallado con ingredientes, pasos y costo por porción
- Carga desde la base de datos — siempre actualizada

### 💰 Control de presupuesto
- Barra de progreso circular animada en el Dashboard
- Costo estimado por porción y por comida
- Diferencia entre costo del plan y presupuesto disponible
- Presets rápidos: $150k, $200k, $300k, $400k semanales

### 🌍 Bilingüe ES / EN
- Cambio de idioma instantáneo desde el perfil
- Traducciones completas de toda la interfaz
- Nombres de recetas en español e inglés
- Persistencia del idioma entre sesiones

### 🔐 Autenticación
- Registro e inicio de sesión con email y contraseña
- Tokens **JWT** generados desde PHP sin librerías externas
- Sesión persistida en `localStorage`
- Perfil personalizable: presupuesto, personas, dieta, idioma

---

## ✦ Stack tecnológico

| Capa | Tecnología | Propósito |
|---|---|---|
| Framework UI | **React 18** | Componentes reactivos y estado local |
| Build tool | **Vite 5** | Dev server ultrarrápido + bundling |
| Estilos | **Tailwind CSS 3** | Sistema de diseño con utilidades |
| Estado global | **Zustand** | Auth, nevera, plan, UI — todo persistido |
| Routing | **React Router 6** | Navegación SPA sin recargas |
| Internacionalización | **i18next** | ES / EN con cambio dinámico |
| HTTP | **Axios** | Llamadas al backend con token automático |
| Fechas | **date-fns** | Cálculo de vencimientos y rangos |
| Iconos | **Lucide React** | Iconografía consistente y ligera |
| Exportación | **jsPDF + autotable** | Generación de PDF con tabla formateada |
| Backend | **PHP 8.1** | API REST — sin frameworks, ligero y rápido |
| Base de datos | **MySQL 8** | Recetas, usuarios, nevera, planes |
| Auth | **JWT manual** | HS256 implementado desde cero en PHP |
| Servidor local | **XAMPP** | Apache + MySQL para desarrollo |

---

## ✦ Instalación

### Requisitos previos

- [Node.js 18+](https://nodejs.org/)
- [XAMPP](https://www.apachefriends.org/) con Apache y MySQL activos

### 1 · Clonar el repositorio

```bash
git clone https://github.com/CristianDeev/mealplan.git
cd mealplan
```

### 2 · Instalar dependencias del frontend

```bash
npm install
```

### 3 · Configurar la base de datos

Abre **phpMyAdmin** en `http://localhost/phpmyadmin` e importa los archivos en este orden:

```
1. backend/database.sql              ← Schema + recetas base
2. backend/recipes_expanded.sql      ← +75 recetas adicionales
3. backend/recipes_extra_100.sql     ← +100 recetas más
4. backend/recipe_ingredients_full.sql ← Ingredientes de todas las recetas
5. backend/fix_prices.sql            ← Precios correctos por unidad
```

### 4 · Copiar el backend a XAMPP

```
C:/xampp/htdocs/mealplan/backend/
```

### 5 · Configurar credenciales

Edita `backend/config/db.php`:

```php
define('DB_HOST', 'localhost');
define('DB_USER', 'root');           // tu usuario MySQL
define('DB_PASS', '');               // vacía por defecto en XAMPP
define('DB_NAME', 'mealplan');
define('JWT_SECRET', 'tu_clave_secreta_aqui');
```

### 6 · Levantar el proyecto

```bash
npm run dev
```

Abre `http://localhost:5173`, regístrate y empieza a planear tus comidas. ✅

---

## ✦ Estructura del proyecto

```
mealplan/
│
├── 📁 src/
│   ├── 📁 components/
│   │   ├── 📁 ui/            # Button · Input · Modal · Toast · Badge · Card
│   │   └── 📁 layout/        # AppShell — sidebar desktop + bottom nav mobile
│   │
│   ├── 📁 pages/
│   │   ├── Dashboard.jsx     # Balance, comidas de hoy, alertas de vencimiento
│   │   ├── Plan.jsx          # Plan semanal 7 días × 3 comidas
│   │   ├── Nevera.jsx        # Ingredientes con categorías y fechas
│   │   ├── Mercado.jsx       # Lista de compras + exportar PDF
│   │   ├── Recetas.jsx       # 210+ recetas con filtros y modal detallado
│   │   ├── Perfil.jsx        # Presupuesto, personas, dieta, idioma
│   │   └── Auth.jsx          # Login + Registro
│   │
│   ├── 📁 store/
│   │   └── index.js          # useAuthStore · useFridgeStore · usePlanStore · useUIStore
│   │
│   ├── 📁 i18n/
│   │   ├── es.js             # Traducciones en español
│   │   ├── en.js             # Traducciones en inglés
│   │   └── index.js          # Configuración i18next
│   │
│   ├── 📁 lib/
│   │   ├── api.js            # Axios con token JWT automático en headers
│   │   └── utils.js          # fmtCOP · fmtDate · CATEGORIES · UNITS
│   │
│   ├── App.jsx               # Rutas + guards de autenticación + toast global
│   ├── main.jsx              # Entry point
│   └── index.css             # Tailwind base + estilos globales
│
├── 📁 backend/
│   ├── 📁 config/
│   │   ├── db.php            # Conexión PDO + helpers cors/json/error
│   │   └── jwt.php           # createJWT · verifyJWT · requireAuth
│   │
│   ├── 📁 api/
│   │   ├── 📁 auth/
│   │   │   ├── login.php     # POST — autenticación, devuelve JWT
│   │   │   ├── register.php  # POST — registro de nuevo usuario
│   │   │   └── profile.php   # POST — actualizar preferencias
│   │   ├── 📁 plan/
│   │   │   ├── generate.php  # POST — algoritmo de planificación semanal
│   │   │   └── active.php    # GET  — cargar plan activo + lista de mercado
│   │   ├── 📁 fridge/
│   │   │   ├── list.php      # GET  — ingredientes del usuario
│   │   │   ├── add.php       # POST — agregar ingrediente
│   │   │   └── delete.php    # POST — eliminar ingrediente
│   │   └── 📁 recipes/
│   │       └── list.php      # GET  — todas las recetas con filtros
│   │
│   ├── database.sql                  # Schema completo + recetas base
│   ├── recipes_expanded.sql          # +75 recetas colombianas
│   ├── recipes_extra_100.sql         # +100 recetas adicionales
│   ├── recipe_ingredients_full.sql   # Ingredientes de todas las recetas
│   └── fix_prices.sql               # Precios correctos por unidad
│
├── index.html
├── vite.config.js            # Proxy /api → XAMPP
├── tailwind.config.js
├── postcss.config.js
└── package.json
```

---

## ✦ API endpoints

| Método | Endpoint | Auth | Descripción |
|---|---|---|---|
| `POST` | `/api/auth/register.php` | ❌ | Registro de nuevo usuario |
| `POST` | `/api/auth/login.php` | ❌ | Login — devuelve JWT + datos del usuario |
| `POST` | `/api/auth/profile.php` | ✅ | Actualizar presupuesto, dieta, idioma |
| `GET`  | `/api/plan/active.php` | ✅ | Cargar plan activo + lista de mercado |
| `POST` | `/api/plan/generate.php` | ✅ | Generar nuevo plan semanal aleatorio |
| `GET`  | `/api/fridge/list.php` | ✅ | Listar ingredientes en la nevera |
| `POST` | `/api/fridge/add.php` | ✅ | Agregar ingrediente a la nevera |
| `POST` | `/api/fridge/delete.php` | ✅ | Eliminar ingrediente de la nevera |
| `GET`  | `/api/recipes/list.php` | ✅ | Listar recetas con filtros opcionales |

El token JWT se envía automáticamente en cada petición autenticada:
```
Authorization: Bearer <token>
```

---

## ✦ Cómo funciona el algoritmo

```
1. Obtener preferencias del usuario (presupuesto, personas, dieta)
       ↓
2. Cargar ingredientes de la nevera
       ↓
3. Cargar todas las recetas de la DB filtradas por dieta
       ↓
4. Calcular score de cada receta:
   score = número de ingredientes que coinciden con la nevera
       ↓
5. Separar recetas por tipo (breakfast / lunch / dinner)
   Ordenar: primero las de mayor score, luego shuffle() aleatorio
       ↓
6. Asignar recetas a 7 días × 3 comidas
   Regla: no repetir la misma receta en la misma semana
       ↓
7. Calcular lista de mercado:
   ingredientes del plan - ingredientes en nevera = lo que hay que comprar
       ↓
8. Guardar plan en DB y devolver plan + lista al frontend
```

---

## ✦ Roadmap

- [ ] Transferencia de ingredientes sobrantes a la siguiente semana
- [ ] Historial de planes anteriores
- [ ] Compartir plan con compañeros de apartamento
- [ ] Modo sin conexión (PWA)
- [ ] Integración con supermercados para precios en tiempo real
- [ ] Escáner de código de barras para agregar a la nevera

---

## ✦ Contribuir

¡Las contribuciones son bienvenidas!

```bash
# Fork → Clone → Branch
git checkout -b feature/nueva-funcionalidad

# Cambios + commit
git commit -m "feat: descripción clara del cambio"

# Push + Pull Request
git push origin feature/nueva-funcionalidad
```

---

## ✦ Licencia

Distribuido bajo la licencia **MIT**. Consulta el archivo [`LICENSE`](LICENSE) para más información.

---

<div align="center">

<br/>

Hecho con 💚 en Colombia 🇨🇴

**⭐ Si este proyecto te fue útil, dale una estrella — significa mucho**

<br/>

</div>