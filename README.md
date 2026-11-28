
# Portafolio Profesional en React (Avance 1)

Proyecto desarrollado con **React + Vite** para la asignatura **Interfaces en React** (Institución Universitaria Antonio José Camacho), orientado a un **portafolio individual de desarrollo de software** con identidad visual en **tonalidad rojiza** (crimson / burgundy sobre fondo oscuro).

## Arquitectura y estado general

- **Arquitectura base en React + Vite**: separación modular en `components/`, `views/`, `context/` y `data/`.
- **Navegación y layout compartido (`src/App.jsx`)**: envuelve toda la aplicación en `PortfolioProvider` y renderiza de forma común la barra superior `Navbar` (`src/components/Navbar.jsx`, con acceso a las 5 vistas y menú adaptable móvil) y el pie de página `Footer` (`src/components/Footer.jsx`, con enlaces a todas las secciones y canales de contacto).
- **Gestión de estado global con `useContext`**: `PortfolioProvider` en `src/context/PortfolioContext.jsx` define las vistas en `NAV_VIEWS`, administra la vista activa (`activeView`), la navegación (`navigateTo`) y los estados de carga (`loading`, `error`).
- **Carga asíncrona con Promesas y `useEffect`**: `fetchPortfolioOverview()` en `src/data/portfolioData.js` simula la obtención asíncrona del perfil y los proyectos del portafolio.

## Descripción de todas las vistas del proyecto

| Vista (`id`) | Nombre en navegación | Archivo principal | Estado actual |
| :--- | :--- | :--- | :--- |
| `inicio` | Presentación y Biografía | `src/views/HomeView.jsx` | Implementada |
| `proyectos` | Proyectos | `src/views/ProjectsPreviewView.jsx` | Avance inicial (parcial) |
| `stack` | Stack y Estudios | `src/views/NextAdvanceView.jsx` | Planificada (próximo avance) |
| `contacto` | Contacto | `src/views/NextAdvanceView.jsx` | Planificada (próximo avance) |
| `propuesta` | Propuesta de Valor | `src/views/NextAdvanceView.jsx` | Planificada (próximo avance) |

### 1. Presentación y Biografía (`inicio` — `src/views/HomeView.jsx`)
Vista principal de bienvenida del portafolio. Incluye:
- **Banner de presentación (Hero)**: insignia de perfil, saludo con el nombre del desarrollador, rol profesional, descripción breve y dos botones *Call to Action* (`Ver Proyectos` hacia la vista `proyectos` y `Contáctame` hacia la vista `contacto`).
- **Tarjeta lateral de perfil**: ilustración SVG personalizada (`ProfileIllustration`), nombre, ubicación (`Cali, Colombia`) e indicador de disponibilidad.
- **Biografía y Trayectoria**: grilla con 4 tarjetas informativas (*Formación Académica*, *Enfoque en Frontend & React*, *Resolución de Problemas Reales* y *Aprendizaje Continuo & IA*), cada una con ícono, etiqueta, título, subtítulo y descripción.
- **Redes Sociales y Canales Profesionales**: tarjetas con enlaces externos a GitHub, LinkedIn y Correo Directo.

### 2. Proyectos (`proyectos` — `src/views/ProjectsPreviewView.jsx`)
Vista dedicada al portafolio de desarrollo de software (avance inicial):
- **Carga asíncrona y manejo de estados**: consume `projects`, `loading` y `error` desde `PortfolioContext`, mostrando mensajes de carga o error según corresponda.
- **Tarjetas reutilizables con `Props`**: renderiza la lista de proyectos propios mediante el componente `ProjectCard` (`src/components/ProjectCard.jsx`), mostrando categoría, año, título, descripción corta, tecnologías utilizadas, rol y estado.
- **Banner de avance**: resume lo implementado en esta entrega y detalla lo que se integrará en el siguiente avance (filtros por 2 atributos mediante selector + búsqueda, paginación de 10 proyectos por página y sidebar de *Ver Detalle* con los 8 atributos completos).

### 3. Stack y Estudios (`stack` — `src/views/NextAdvanceView.jsx`)
Vista actualmente representada por una pantalla de avance planificado (`NextAdvanceView` con `viewKey="stack"`), con botón para volver a *Presentación y Biografía* y el detalle de su implementación futura:
- Mínimo 3 tarjetas de stack tecnológico con imágenes y descripción.
- Mínimo 2 herramientas de IA utilizadas en el flujo de desarrollo.
- Timeline con mínimo 3 experiencias laborales o proyectos destacados.

### 4. Contacto (`contacto` — `src/views/NextAdvanceView.jsx`)
Vista actualmente representada por una pantalla de avance planificado (`NextAdvanceView` con `viewKey="contacto"`), con botón de retorno al inicio y el detalle de su implementación futura:
- Formulario validado: nombre y apellidos (solo letras, máx. 20 caracteres), correo válido y teléfono numérico.
- Mensaje de confirmación/agradecimiento al enviar el formulario.
- Sección con mínimo 5 testimonios de clientes, docentes o colegas.

### 5. Propuesta de Valor (`propuesta` — `src/views/NextAdvanceView.jsx`)
Vista abierta actualmente representada por una pantalla de avance planificado (`NextAdvanceView` con `viewKey="propuesta"`), con botón de retorno al inicio y el detalle de su implementación futura:
- Título de la página y propuesta profesional clara.
- Mínimo 2 secciones principales abiertas (metodología, diferenciales o servicios).
- Integración visual con la identidad rojiza del portafolio.

## Scripts disponibles

```bash
npm install
npm run dev
npm run build
```

# portafolio

