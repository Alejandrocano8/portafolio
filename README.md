# Portafolio Editorial en React (Avance 1)

Proyecto desarrollado con **React + Vite** para la asignatura **Interfaces en React** (Institución Universitaria Antonio José Camacho), orientado a un **portafolio individual de desarrollo de software** con estética de monografía editorial en **tonalidad rojiza** (modo tinta carmesí y modo papel editorial).

## Línea de diseño e inspiración

- **Estética editorial carmesí**: tipografía serif expresiva (*Fraunces*) combinada con lectura técnica limpia (*Plus Jakarta Sans* y *JetBrains Mono*), textura sutil de papel granulado, numeración de capítulos en romano (`I`–`V`), líneas punteadas de índice y sombras sólidas tipo imprenta.
- **Identidad propia**: incluye barra de navegación superior fija, cambio dinámico de tema (*Modo Tinta Carmesí* / *Modo Papel Editorial*), barra superior de progreso de lectura, placa ilustrada de autor e índice interactivo de capítulos dentro de la vista inicial.

## Estado actual del avance

### Implementado en este avance
- **Arquitectura modular en React + Vite**: `components/`, `views/`, `context/` y `data/`.
- **Estado global con `useContext`**: [PortfolioContext.jsx](src/context/PortfolioContext.jsx) gestiona la vista activa, el tema oscuro/claro y los datos cargados.
- **Carga asíncrona con Promesas y `useEffect`**: `fetchPortfolioOverview()` en [portfolioData.js](src/data/portfolioData.js).
- **Vista de Presentación y Biografía (`I`)**:
  - Header, logo y Navbar ([Navbar.jsx](src/components/Navbar.jsx)) con menú móvil y botón de cambio de tema.
  - Banner editorial con retrato ilustrado, descripción, **2 botones Call to Action** (*Ver Proyectos* y *Contáctame*) e índice de capítulos con dotted leaders.
  - Sección de Biografía con capitular editorial y 4 fichas numeradas.
  - Sección de Redes Sociales (GitHub, LinkedIn y Correo Directo).
  - Footer resumen ([Footer.jsx](src/components/Footer.jsx)).
- **Avance inicial de Proyectos (`II`)**:
  - Tarjetas reutilizables ([ProjectCard.jsx](src/components/ProjectCard.jsx)) vía `Props` con proyectos propios de portafolio de software.

### Pendiente para próximos avances
- **Vista de Proyectos completa (`II`)**: filtros por 2 atributos, botones *Filtrar* / *Limpiar Filtros*, paginación de 10 en 10 y sidebar de *Ver Detalle* (8 atributos).
- **Vista de Stack Tecnológico (`III`)**, **Formulario de Contacto y Testimonios (`IV`)** y **Propuesta de Valor (`V`)**.

## Scripts disponibles

```bash
npm install
npm run dev
npm run build
```
