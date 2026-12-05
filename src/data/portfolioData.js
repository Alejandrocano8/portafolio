export const profileData = {
  name: 'Alejandro Cano',
  brand: 'AC',
  role: 'Desarrollador de Software & Interfaces en React',
  badge: 'Portafolio Profesional',
  headline: 'Construyo interfaces web modernas, rápidas y centradas en el usuario.',
  description:
    'Estudiante de Ingeniería / Desarrollo de Software enfocado en React, JavaScript moderno y arquitectura de componentes reutilizables. Este portafolio reúne mis proyectos de desarrollo web, aplicaciones interactivas y soluciones de software.',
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
      title: 'Enfoque en Frontend & React',
      subtitle: 'Componentes, Hooks y Estado Global',
      description:
        'Especializado en la creación de interfaces dinámicas mediante programación declarativa, manejo de estado con useState y useContext, consumo asíncrono con Promesas y diseño adaptable.',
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
      handle: 'alejandro.cano@correo.edu.co',
      url: 'mailto:alejandro.cano@correo.edu.co',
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
