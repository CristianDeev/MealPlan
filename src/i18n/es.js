export default {
  translation: {
    // Nav
    nav: {
      dashboard:  'Inicio',
      plan:       'Mi Plan',
      fridge:     'Mi Nevera',
      mercado:    'Mercado',
      recipes:    'Recetas',
      profile:    'Perfil',
    },
    // Auth
    auth: {
      login:           'Iniciar sesión',
      register:        'Registrarse',
      email:           'Correo electrónico',
      password:        'Contraseña',
      name:            'Nombre completo',
      confirm:         'Confirmar contraseña',
      noAccount:       '¿No tienes cuenta?',
      hasAccount:      '¿Ya tienes cuenta?',
      logout:          'Cerrar sesión',
      welcomeBack:     'Bienvenido de vuelta',
      createAccount:   'Crea tu cuenta',
      tagline:         'Come bien, gasta menos',
    },
    // Dashboard
    dashboard: {
      greeting_morning:   'Buenos días',
      greeting_afternoon: 'Buenas tardes',
      greeting_evening:   'Buenas noches',
      weeklyBudget:       'Presupuesto semanal',
      spent:              'Gastado',
      remaining:          'Disponible',
      todayMeals:         'Comidas de hoy',
      expiringItems:      'Próximos a vencer',
      generatePlan:       'Generar plan semanal',
      noActivePlan:       'No tienes un plan activo',
      noActivePlanSub:    'Genera tu primer plan y empieza a comer mejor',
    },
    // Plan
    plan: {
      title:       'Mi Plan Semanal',
      breakfast:   'Desayuno',
      lunch:       'Almuerzo',
      dinner:      'Cena',
      generating:  'Generando tu plan...',
      regenerate:  'Regenerar plan',
      day: {
        1: 'Lunes', 2: 'Martes', 3: 'Miércoles',
        4: 'Jueves', 5: 'Viernes', 6: 'Sábado', 7: 'Domingo',
      },
    },
    // Fridge
    fridge: {
      title:        'Mi Nevera',
      addItem:      'Agregar ingrediente',
      ingredient:   'Ingrediente',
      quantity:     'Cantidad',
      unit:         'Unidad',
      expires:      'Vence',
      category:     'Categoría',
      empty:        'Tu nevera está vacía',
      emptySub:     'Agrega los ingredientes que tienes disponibles',
      expiresIn:    'Vence en {{days}} días',
      expiredLabel: 'Vencido',
      categories: {
        lacteos:  'Lácteos',
        carnes:   'Carnes',
        verduras: 'Verduras',
        granos:   'Granos',
        frutas:   'Frutas',
        otros:    'Otros',
      },
    },
    // Mercado
    mercado: {
      title:        'Lista de Mercado',
      exportPDF:    'Exportar PDF',
      totalCost:    'Costo estimado',
      budget:       'Presupuesto',
      difference:   'Diferencia',
      empty:        'Tu lista está vacía',
      emptySub:     'Genera un plan semanal para ver qué necesitas comprar',
      noPlan:       'Genera un plan primero',
    },
    // Recipes
    recipes: {
      title:       'Recetas',
      search:      'Buscar recetas...',
      time:        '{{min}} min',
      servings:    '{{n}} porciones',
      difficulty: {
        easy:   'Fácil',
        medium: 'Media',
        hard:   'Difícil',
      },
      ingredients: 'Ingredientes',
      steps:       'Pasos',
      noResults:   'No encontramos recetas con esos filtros',
      filters: {
        all:       'Todas',
        easy:      'Fáciles',
        fast:      'Rápidas (< 20 min)',
        vegetarian:'Vegetarianas',
      },
    },
    // Profile
    profile: {
      title:       'Mi Perfil',
      budget:      'Presupuesto semanal (COP)',
      people:      'Número de personas',
      diet:        'Tipo de dieta',
      language:    'Idioma',
      save:        'Guardar cambios',
      saved:       '✅ Cambios guardados',
      diets: {
        normal:     'Normal',
        vegetarian: 'Vegetariana',
        glutenFree: 'Sin gluten',
      },
    },
    // Common
    common: {
      save:     'Guardar',
      cancel:   'Cancelar',
      delete:   'Eliminar',
      edit:     'Editar',
      add:      'Agregar',
      loading:  'Cargando...',
      error:    'Algo salió mal',
      empty:    'Sin resultados',
      confirm:  '¿Estás seguro?',
      yes:      'Sí, eliminar',
      no:       'Cancelar',
      copLabel: 'COP',
    },
  }
}
