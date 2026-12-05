export const profileData = {
  name: 'Alejandro Cano',
  brand: 'AC',
  role: 'Desarrollador de Software & Interfaces en React',
  badge: 'Portafolio Profesional',
  headline: 'Construyo interfaces web modernas, rápidas y centradas en el usuario.',
  description:
    'Estudiante de Ingeniería / Desarrollo de Software con conocimientos en Java, JavaScript y PHP, además de Docker, Docker Compose, SQL y PostgreSQL. Me enfoco también en React y en la creación de interfaces web modernas y componentes reutilizables. Este portafolio reúne mis proyectos y soluciones de software.',
  location: 'Cali, Colombia',
  availability: 'Disponible para proyectos y prácticas',
  biography: [
    {
      id: 'bio-1',
      title: 'Formación Académica',
      subtitle: 'Institución Universitaria Antonio José Camacho',
      description:
        'Estudiante de tecnología e ingeniería en desarrollo de software, fortaleciendo bases sólidas en lógica de programación, estructuras de datos y diseño de interfaces web con React.',
      tag: 'Educación',
    },
    {
      id: 'bio-2',
      title: 'Desarrollo Web y Tecnologías',
      subtitle: 'Java, JavaScript, PHP, Docker y bases de datos',
      description:
        'Manejo Java, JavaScript y PHP para desarrollar soluciones de software. También trabajo con Docker y Docker Compose para gestionar entornos, y con SQL y PostgreSQL para consultar y administrar datos. En frontend, construyo interfaces dinámicas con React, Hooks y diseño adaptable.',
      tag: 'Especialidad',
    },
    {
      id: 'bio-3',
      title: 'Resolución de Problemas Reales',
      subtitle: 'De la idea al código funcional',
      description:
        'Apasionado por transformar necesidades reales en aplicaciones web limpias, accesibles y escalables, priorizando la experiencia de usuario y la calidad del código.',
      tag: 'Filosofía',
    },
    {
      id: 'bio-4',
      title: 'Aprendizaje Continuo & IA',
      subtitle: 'Flujos modernos de desarrollo',
      description:
        'Integración constante de buenas prácticas con Git/GitHub, herramientas modernas de productividad e inteligencia artificial para acelerar el diseño y las pruebas.',
      tag: 'Crecimiento',
    },
  ],
  socials: [
    {
      id: 'github',
      name: 'GitHub',
      handle: '@alejandrocano-dev',
      url: 'https://github.com/',
      description: 'Repositorios de código, proyectos en React y prácticas académicas.',
    },
    {
      id: 'linkedin',
      name: 'LinkedIn',
      handle: 'Alejandro Cano',
      url: 'https://www.linkedin.com/',
      description: 'Perfil profesional, formación académica y red de contactos.',
    },
    {
      id: 'email',
      name: 'Correo Directo',
      handle: 'canomunozdiegoalejandro@gmail.com',
      url: 'mailto:canomunozdiegoalejandro@gmail.com',
      description: 'Contacto directo para colaboraciones y oportunidades.',
    },
  ],
};

// Proyectos propios de portafolio de desarrollo de software (estructura preparada con 8+ atributos)
export const projectsData = [
  {
    id: 1,
    title: 'Gestor de Tareas Kanban',
    category: 'React',
    year: '2026',
    status: 'Completado',
    shortDescription:
      'Tablero interactivo para organizar tareas por estado con filtros y almacenamiento local.',
    fullDescription:
      'Aplicación web tipo Kanban diseñada para gestionar flujos de trabajo personales. Permite crear, editar, mover y filtrar tareas entre columnas utilizando hooks de React y persistencia en LocalStorage.',
    technologies: ['React', 'useState', 'CSS Grid', 'LocalStorage'],
    role: 'Desarrollador Frontend',
    repoUrl: 'https://github.com/',
  },
  {
    id: 2,
    title: 'Dashboard de Finanzas Personales',
    category: 'React',
    year: '2026',
    status: 'Completado',
    shortDescription:
      'Panel visual para el control de ingresos, gastos mensuales y metas de ahorro.',
    fullDescription:
      'Interfaz analítica con resumen de balance mensual, categorización de movimientos y validaciones de formularios para llevar el control financiero diario.',
    technologies: ['React', 'useContext', 'JavaScript ES6', 'Responsive UI'],
    role: 'UI & Frontend Developer',
    repoUrl: 'https://github.com/',
  },
  {
    id: 3,
    title: 'Buscador de Películas & Series',
    category: 'JavaScript',
    year: '2025',
    status: 'Completado',
    shortDescription:
      'Catálogo dinámico con consultas asíncronas mediante Promesas y vista de detalles.',
    fullDescription:
      'Aplicación conectada a servicios de datos mediante Promesas y fetch asíncrono, con búsqueda en tiempo real, estados de carga y tarjetas informativas.',
    technologies: ['JavaScript', 'Promesas', 'Fetch API', 'CSS3'],
    role: 'Desarrollador Web',
    repoUrl: 'https://github.com/',
  },
  {
    id: 4,
    title: 'Sistema de Reservas Universitarias',
    category: 'Fullstack',
    year: '2026',
    status: 'En progreso',
    shortDescription:
      'Plataforma para agendar salas de estudio y laboratorios académicos por horario.',
    fullDescription:
      'Prototipo de gestión de reservas académicas con validación de disponibilidad horaria, roles de estudiante y panel de historial.',
    technologies: ['React', 'Node.js', 'REST API', 'Context API'],
    role: 'Desarrollador Fullstack',
    repoUrl: 'https://github.com/',
  },
  {
    id: 5,
    title: 'Generador de Paletas Accesibles',
    category: 'UI/UX',
    year: '2025',
    status: 'Completado',
    shortDescription:
      'Herramienta interactiva para crear combinaciones de color y validar contraste WCAG.',
    fullDescription:
      'Utilidad orientada a diseñadores y desarrolladores frontend que calcula relaciones de contraste en vivo y permite copiar variables CSS listas para usar.',
    technologies: ['JavaScript', 'CSS Variables', 'Accesibilidad', 'HTML5'],
    role: 'Diseñador & Frontend',
    repoUrl: 'https://github.com/',
  },
  {
    id: 6,
    title: 'Plataforma de Notas Markdown',
    category: 'React',
    year: '2025',
    status: 'Completado',
    shortDescription:
      'Editor minimalista de apuntes técnicos con vista previa instantánea y etiquetas.',
    fullDescription:
      'Aplicación de toma de notas enfocada en estudiantes de programación, con organización por carpetas temáticas y búsqueda rápida por palabras clave.',
    technologies: ['React', 'useEffect', 'Hooks', 'Markdown'],
    role: 'Desarrollador Frontend',
    repoUrl: 'https://github.com/',
  },
  {
    id: 7,
    title: 'API REST de Inventario',
    category: 'Java',
    year: '2025',
    status: 'Completado',
    shortDescription:
      'Servicio backend para gestionar productos, categorías y stock de un inventario.',
    fullDescription:
      'API REST construida en Java para registrar, consultar y actualizar productos de inventario. Implementa operaciones CRUD, validación de datos y conexión a base de datos relacional para persistencia segura.',
    technologies: ['Java', 'Spring Boot', 'SQL', 'PostgreSQL'],
    role: 'Desarrollador Backend',
    repoUrl: 'https://github.com/',
  },
  {
    id: 8,
    title: 'Sistema de Biblioteca con PostgreSQL',
    category: 'Java',
    year: '2025',
    status: 'Completado',
    shortDescription:
      'Aplicación para administrar préstamos, usuarios y catálogo de libros.',
    fullDescription:
      'Sistema académico para control de biblioteca con registro de libros, usuarios y préstamos. Usa consultas SQL y PostgreSQL para reportes, disponibilidad y control de historial.',
    technologies: ['Java', 'JDBC', 'PostgreSQL', 'SQL'],
    role: 'Desarrollador Backend',
    repoUrl: 'https://github.com/',
  },
  {
    id: 9,
    title: 'Panel Administrativo en PHP',
    category: 'PHP',
    year: '2024',
    status: 'Completado',
    shortDescription:
      'Panel web para gestionar usuarios, roles y contenido con autenticación básica.',
    fullDescription:
      'Aplicación web en PHP con módulos de autenticación, gestión de usuarios y administración de registros. Incluye formularios validados, sesiones y conexión a base de datos para operaciones CRUD.',
    technologies: ['PHP', 'MySQL', 'HTML5', 'CSS3'],
    role: 'Desarrollador Web',
    repoUrl: 'https://github.com/',
  },
  {
    id: 10,
    title: 'Entorno de Desarrollo con Docker Compose',
    category: 'DevOps',
    year: '2026',
    status: 'Completado',
    shortDescription:
      'Entorno contenerizado para levantar app web, API y base de datos con un solo comando.',
    fullDescription:
      'Configuración de entorno local usando Docker y Docker Compose para orquestar servicios de frontend, backend y PostgreSQL. Facilita la reproducibilidad del proyecto y reduce errores de configuración entre equipos.',
    technologies: ['Docker', 'Docker Compose', 'PostgreSQL', 'Nginx'],
    role: 'Desarrollador DevOps',
    repoUrl: 'https://github.com/',
  },
  {
    id: 11,
    title: 'Landing Page de Cafetería Local',
    category: 'JavaScript',
    year: '2024',
    status: 'Completado',
    shortDescription:
      'Sitio web responsive para mostrar menú, horarios y contacto de una cafetería.',
    fullDescription:
      'Landing page enfocada en negocio local con secciones de productos, testimonios y llamada a la acción. Desarrollada con enfoque mobile-first y buenas prácticas de maquetación semántica.',
    technologies: ['HTML5', 'CSS3', 'JavaScript', 'Responsive UI'],
    role: 'Desarrollador Frontend',
    repoUrl: 'https://github.com/',
  },
  {
    id: 12,
    title: 'App de Clima con Consumo de API',
    category: 'JavaScript',
    year: '2025',
    status: 'Completado',
    shortDescription:
      'Consulta del clima por ciudad usando peticiones asíncronas y renderizado dinámico.',
    fullDescription:
      'Aplicación que consume una API pública para mostrar temperatura, humedad y estado del clima en tiempo real. Gestiona estados de carga, errores y búsqueda por ciudad con Promesas.',
    technologies: ['JavaScript', 'Fetch API', 'Promesas', 'CSS3'],
    role: 'Desarrollador Web',
    repoUrl: 'https://github.com/',
  },
  {
    id: 13,
    title: 'E-commerce de Ropa con Carrito',
    category: 'React',
    year: '2026',
    status: 'En progreso',
    shortDescription:
      'Tienda web con catálogo, filtros básicos y carrito de compras persistente.',
    fullDescription:
      'Prototipo de e-commerce desarrollado en React con componentes reutilizables, manejo de estado para carrito y vista de productos. Diseñado para escalar hacia integración con API y pagos.',
    technologies: ['React', 'useContext', 'JavaScript ES6', 'CSS Grid'],
    role: 'Desarrollador Frontend',
    repoUrl: 'https://github.com/',
  },
  {
    id: 14,
    title: 'Sistema de Citas Médicas',
    category: 'Fullstack',
    year: '2026',
    status: 'En progreso',
    shortDescription:
      'Plataforma para agendar citas, gestionar pacientes y consultar disponibilidad.',
    fullDescription:
      'Aplicación fullstack para registro de pacientes y programación de citas médicas. Combina frontend en React con API en Java y base de datos PostgreSQL para manejo confiable de la información.',
    technologies: ['React', 'Java', 'Spring Boot', 'PostgreSQL'],
    role: 'Desarrollador Fullstack',
    repoUrl: 'https://github.com/',
  },
  {
    id: 15,
    title: 'CRUD de Estudiantes en PHP y PostgreSQL',
    category: 'PHP',
    year: '2025',
    status: 'Completado',
    shortDescription:
      'Módulo web para crear, listar, editar y eliminar registros de estudiantes.',
    fullDescription:
      'Proyecto CRUD enfocado en buenas prácticas de formularios, validación de datos y consultas SQL. Permite administrar información académica básica con persistencia en PostgreSQL.',
    technologies: ['PHP', 'PostgreSQL', 'SQL', 'Bootstrap'],
    role: 'Desarrollador Web',
    repoUrl: 'https://github.com/',
  },
  {
    id: 16,
    title: 'Portafolio Fotográfico Responsive',
    category: 'UI/UX',
    year: '2024',
    status: 'Completado',
    shortDescription:
      'Sitio visual para exhibir galerías fotográficas con diseño limpio y adaptable.',
    fullDescription:
      'Portafolio web orientado a presentación visual con galería responsive, secciones de servicios y contacto. Prioriza rendimiento, jerarquía visual y experiencia en dispositivos móviles.',
    technologies: ['HTML5', 'CSS3', 'JavaScript', 'Figma'],
    role: 'Diseñador & Frontend',
    repoUrl: 'https://github.com/',
  },
  {
    id: 17,
    title: 'Microservicio de Autenticación',
    category: 'Java',
    year: '2026',
    status: 'En progreso',
    shortDescription:
      'Servicio backend para registro, inicio de sesión y manejo básico de usuarios.',
    fullDescription:
      'Microservicio en Java orientado a autenticación de usuarios con validación de credenciales y estructura preparada para integración con otros módulos. Diseñado para ejecutarse en contenedores Docker.',
    technologies: ['Java', 'Spring Boot', 'Docker', 'PostgreSQL'],
    role: 'Desarrollador Backend',
    repoUrl: 'https://github.com/',
  },
  {
    id: 18,
    title: 'Chat en Tiempo Real con WebSockets',
    category: 'Fullstack',
    year: '2026',
    status: 'En progreso',
    shortDescription:
      'Aplicación de mensajería instantánea con salas y actualización en tiempo real.',
    fullDescription:
      'Proyecto fullstack para comunicación en tiempo real con manejo de salas y mensajes. Utiliza WebSockets para la transmisión instantánea y una interfaz en React enfocada en usabilidad.',
    technologies: ['React', 'Node.js', 'WebSockets', 'Docker'],
    role: 'Desarrollador Fullstack',
    repoUrl: 'https://github.com/',
  },
  {
    id: 19,
    title: 'Analizador de Logs con Scripts SQL',
    category: 'SQL',
    year: '2025',
    status: 'Completado',
    shortDescription:
      'Conjunto de consultas y vistas para analizar eventos y errores en registros del sistema.',
    fullDescription:
      'Proyecto orientado a análisis de logs almacenados en base de datos. Incluye scripts SQL para filtrar incidencias, generar métricas y apoyar la detección de fallos recurrentes.',
    technologies: ['SQL', 'PostgreSQL', 'Docker', 'Data Analysis'],
    role: 'Desarrollador Backend',
    repoUrl: 'https://github.com/',
  },
  {
    id: 20,
    title: 'Gestor de Gastos Compartidos',
    category: 'React',
    year: '2026',
    status: 'Completado',
    shortDescription:
      'Aplicación para dividir gastos entre grupos y calcular saldos pendientes.',
    fullDescription:
      'Aplicación web que permite registrar gastos grupales, calcular balances por persona y visualizar deudas pendientes. Construida con React y manejo de estado para una experiencia fluida.',
    technologies: ['React', 'JavaScript ES6', 'LocalStorage', 'CSS3'],
    role: 'Desarrollador Frontend',
    repoUrl: 'https://github.com/',
  },
];

/**
 * Simula la carga asíncrona de datos del portafolio mediante Promesas.
 */
export function fetchPortfolioOverview() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        profile: profileData,
        projects: projectsData,
      });
    }, 350);
  });
}
