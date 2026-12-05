# Portafolio Profesional en React — Diego Alejandro Cano Muñoz

Proyecto Final desarrollado con **React + Vite** para la asignatura **Interfaces en React** (**Institución Universitaria Antonio José Camacho**). Presenta un portafolio individual con estética de monografía editorial oscura en **tonalidad carmesí** (con selector entre tema oscuro sombrío y papel envejecido).

## Conceptos de JavaScript y React implementados

- **JavaScript moderno**: funciones puras, arreglos y objetos estructurados en [portfolioData.js](src/data/portfolioData.js), gestión de eventos (`onClick`, `onChange`, `onSubmit`, `scroll`) y procesos asíncronos mediante **Promesas** (`fetchPortfolioOverview()`, `sendContactRequest()`).
- **Componentes y `Props`**: componentes modulares reutilizables (`Navbar`, `Footer`, `ProjectCard` con `project`, `onSelect`, `isSelected`).
- **Hooks y Ciclo de vida**:
  - `useState` para navegación entre vistas, cambio de tema, filtros, paginación, proyecto seleccionado y estado/validaciones del formulario.
  - `useEffect` para carga inicial asíncrona de datos, sincronización del atributo `data-theme` y barra superior de progreso de lectura.
  - `useMemo` para el filtrado y paginación eficiente de proyectos.
  - `useContext` en [PortfolioContext.jsx](src/context/PortfolioContext.jsx) para compartir globalmente el perfil, proyectos, stack, herramientas de IA, timeline, testimonios, propuesta de valor y navegación.

## Módulos y vistas del sistema

1. **Presentación y Biografía (`src/views/HomeView.jsx`)**:
   - Header con logotipo (`AC`), barra de navegación fija (`Navbar.jsx`), menú móvil y cambio de tema oscuro/claro.
   - Banner editorial de presentación con retrato ilustrado SVG, descripción del perfil, **2 botones Call to Action** (*Ver Proyectos* y *Contáctame*) e índice interactivo de capítulos (`I`–`V`).
   - Sección de Biografía con capitular editorial y 4 fichas numeradas.
   - Sección de Redes Sociales (GitHub, LinkedIn y Correo Directo) y `Footer.jsx`.
2. **Listado de Proyectos (`src/views/ProjectsPreviewView.jsx`)**:
   - Carga inicial de **10 proyectos por página** con **paginación funcional** (20 proyectos en total).
   - **Filtros por 2 atributos**: selector de categoría (`<select>`) y búsqueda libre por título o tecnología (`<input>`), con botones **Filtrar** y **Limpiar Filtros**.
   - Tarjetas con los atributos principales y botón **Ver Detalle** que abre un **sidebar lateral** con los **8 atributos completos** del proyecto seleccionado.
3. **Stack Tecnológico y Estudios (`src/views/StackView.jsx`)**:
   - Tarjetas con tecnologías manejadas (`JavaScript & React`, `Java`, `PHP`, `SQL & PostgreSQL`, `Docker & Docker Compose`, `Git & GitHub`).
   - Sección de herramientas de Inteligencia Artificial utilizadas (`GitHub Copilot`, `OpenCode`, `Antigravity`).
   - Timeline cronológico con 3 experiencias prácticas y académicas.
4. **Formulario de Contacto y Testimonios (`src/views/ContactView.jsx`)**:
   - Ficha de contacto directo (**Diego Alejandro Cano Muñoz**, teléfono `3226746765`, correo `canomunozdiegoalejandro@gmail.com`).
   - Formulario obligatorio con validaciones: nombre y apellidos (solo letras, máx. 20 caracteres), correo electrónico válido, teléfono numérico y descripción del proyecto, más **mensaje de agradecimiento** tras el envío.
   - Sección con **5 testimonios**.
5. **Propuesta de Valor (`src/views/ValueView.jsx`)**:
   - Sección principal abierta enfocada en **Mantenimiento y Reparación de Equipos de Cómputo**, desglosada por tipos de servicio (limpieza interna y control térmico, reparación de hardware, actualización SSD/RAM, formateo/respaldo/optimización y puesta a punto de entornos).
   - Sección secundaria abierta con pilares metodológicos que combinan soporte técnico de hardware con desarrollo de software, y llamado a la acción hacia Contacto.

## Cómo ejecutar el proyecto

```bash
npm install
npm run dev
npm run build
```

> En PowerShell de Windows, si la política de ejecución restringe `npm.ps1`, utiliza `npm.cmd install`, `npm.cmd run dev` y `npm.cmd run build`.
