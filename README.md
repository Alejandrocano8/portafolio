# Portafolio Profesional en React — Diego Alejandro Cano Muñoz

Proyecto Final desarrollado con **React 19 + Vite 6** para la asignatura **Interfaces en React** (**Institución Universitaria Antonio José Camacho**). Presenta un portafolio individual de desarrollo de software y soporte técnico con una estética editorial oscura en **tonalidad carmesí sombría** y cambio de tema dual.

> **Despliegue en producción:** El proyecto se encuentra desplegado en **Vercel** (puedes agregar aquí el enlace público de tu despliegue cuando lo desees: `https://tu-portafolio.vercel.app`).

---

## Diseño e identidad visual

- **Estética editorial carmesí**: diseño tipo monografía impresa en tonos oscuros y rojo sangre (`#070405` / `#c8192e`), con textura granulada en CSS, numeración de capítulos en romano (`I`–`V`), líneas punteadas de índice, capitular editorial y sombras sólidas estilo imprenta.
- **Tema dual (`data-theme`)**: interruptor en la barra superior para alternar entre el **modo oscuro carmesí** (por defecto) y un **modo claro en pergamino envejecido**.
- **Tipografía**: combinación de *Fraunces* (títulos editoriales), *Plus Jakarta Sans* (lectura) y *JetBrains Mono* (etiquetas técnicas y metadatos).
- **Indicador de lectura**: barra superior dinámica que muestra el progreso de desplazamiento en cada vista.

---

## Estructura del proyecto

```text
portafolio/
├── index.html
├── package.json
├── vite.config.js
└── src/
    ├── App.jsx
    ├── index.css
    ├── main.jsx
    ├── components/
    │   ├── Footer.jsx
    │   ├── Navbar.jsx
    │   └── ProjectCard.jsx
    ├── context/
    │   └── PortfolioContext.jsx
    ├── data/
    │   └── portfolioData.js
    └── views/
        ├── HomeView.jsx
        ├── ProjectsPreviewView.jsx
        ├── StackView.jsx
        ├── ContactView.jsx
        └── ValueView.jsx
```

---

## Conceptos de JavaScript y React implementados

- **JavaScript moderno**:
  - Funciones reutilizables (`sanitizeLetters`, `sanitizeDigits`, `validateForm`, `fetchPortfolioOverview`, `sendContactRequest`).
  - Manejo de arreglos y objetos estructurados en `src/data/portfolioData.js`.
  - Gestión de eventos (`onClick`, `onChange`, `onSubmit`, `scroll`).
  - Procesos asíncronos mediante **Promesas** para simular la carga inicial de datos del portafolio (`fetchPortfolioOverview`) y el envío del formulario de contacto (`sendContactRequest`).
- **React**:
  - **Componentes y `Props`**: componentes modulares (`Navbar`, `Footer`, `ProjectCard` recibiendo `project`, `onSelect` e `isSelected`).
  - **Ciclo de vida y `useEffect`**: carga inicial asíncrona con limpieza de montaje, sincronización de `data-theme` en `<html>` y suscripción/limpieza del evento `scroll`.
  - **Estado local (`useState`)**: control del menú móvil, campos del formulario, errores de validación, filtros, paginación y proyecto seleccionado en el sidebar.
  - **Memoización (`useMemo`)**: cálculo optimizado de categorías, resultados filtrados y elementos paginados.
  - **Estado global (`useContext`)**: `PortfolioProvider` y `usePortfolio` en `src/context/PortfolioContext.jsx` comparten perfil, proyectos, stack, herramientas de IA, timeline, testimonios, propuesta de valor, tema y navegación entre vistas.

---

## Módulos y funcionamiento del sistema

### 1. Vista de Presentación y Biografía (`I` — `src/views/HomeView.jsx`)
- **Header y Navbar (`Navbar.jsx`)**: logotipo (`AC`), navegación hacia las 5 vistas del portafolio, menú adaptable para móviles y botón de cambio de tema.
- **Banner editorial**: retrato ilustrado en SVG (`<AC/>`), presentación del perfil, **2 botones Call to Action** (*Ver Proyectos* y *Contáctame*) e **Índice de Capítulos interactivo (`I`–`V`)**.
- **Biografía**: introducción con capitular editorial y **4 tarjetas numeradas** (*Formación Académica*, *Desarrollo Web y Tecnologías*, *Resolución de Problemas Reales* y *Aprendizaje Continuo & IA*).
- **Redes Sociales y Footer (`Footer.jsx`)**: enlaces a GitHub, LinkedIn y correo directo (`canomunozdiegoalejandro@gmail.com`), más pie de página con resumen, navegación y teléfono (`3226746765`).

### 2. Vista de Listado de Proyectos (`II` — `src/views/ProjectsPreviewView.jsx`)
- **Catálogo de 20 proyectos** de desarrollo de software (React, Java, PHP, JavaScript, Fullstack, UI/UX, DevOps y SQL).
- **Paginación funcional**: muestra inicialmente los **10 primeros proyectos** y permite navegar entre páginas (`Anterior`, números de página y `Siguiente`).
- **Filtros por 2 atributos**:
  1. Selector (`<select>`) por **Categoría**.
  2. Campo libre (`<input>`) de búsqueda por **título, descripción o tecnología**.
  - Incluye botones **Filtrar** y **Limpiar Filtros**.
- **Tarjetas (`ProjectCard.jsx`) y Sidebar de Detalle**: cada tarjeta muestra los datos principales y el botón **Ver Detalle**, que abre un **sidebar lateral** con los **8 atributos completos** del proyecto (título, categoría, año, estado, rol desempeñado, resumen, descripción completa y tecnologías utilizadas) junto con el enlace al repositorio.

### 3. Vista de Stack Tecnológico y Estudios (`III` — `src/views/StackView.jsx`)
- **Stack tecnológico**: 6 tarjetas con ícono, nivel y descripción (*JavaScript & React*, *Java*, *PHP*, *SQL & PostgreSQL*, *Docker & Docker Compose*, *Git & GitHub*).
- **Herramientas de IA**: 3 tarjetas (*GitHub Copilot*, *OpenCode* y *Antigravity*) explicando su uso en el flujo de desarrollo.
- **Experiencias laborales y prácticas**: línea de tiempo cronológica con 3 hitos (*Prácticas de Mantenimiento de Equipos*, *Auxiliar de Soporte Cloud* y *Practicante DevOps Jr.*).

### 4. Vista de Formulario de Contacto y Testimonios (`IV` — `src/views/ContactView.jsx`)
- **Información directa**: tarjeta con nombre completo (**Diego Alejandro Cano Muñoz**), teléfono (`3226746765`), correo (`canomunozdiegoalejandro@gmail.com`) y ubicación (`Cali, Colombia`).
- **Formulario obligatorio con validaciones**:
  - **Nombre** y **Apellidos**: solo permiten letras (incluyendo tildes y `ñ`) con un máximo de **20 caracteres** y contador en tiempo real.
  - **Correo**: validación de formato de correo electrónico válido.
  - **Teléfono**: solo permite el ingreso de dígitos numéricos.
  - **Descripción del proyecto**: campo de texto obligatorio.
  - Botón **Enviar email** con envío simulado mediante Promesa y **mensaje de agradecimiento** con resumen de la solicitud.
- **Testimonios**: sección con **5 testimonios** de docentes, compañeros y colaboradores.

### 5. Vista de Propuesta de Valor (`V` — `src/views/ValueView.jsx`)
- **Sección principal abierta — Mantenimiento de Equipos de Cómputo**: desglose de 5 tipos de servicios y reparaciones (*Limpieza Interna y Control Térmico*, *Diagnóstico y Reparación de Hardware*, *Actualización de SSD y Memoria RAM*, *Formateo, Respaldo y Optimización* y *Puesta a Punto para Estudio y Desarrollo*).
- **Sección secundaria abierta — Diferencial Hardware + Software**: 3 pilares de trabajo (*Diagnóstico Honesto y Claro*, *Visión Integral: Hardware + Software*, *Cuidado de Datos y Pruebas Finales*) y llamado a la acción directo hacia la vista de **Contacto**.

---

## Instalación y ejecución local

```bash
npm install
npm run dev
```

Para generar la compilación de producción y previsualizarla localmente:

```bash
npm run build
npm run preview
```

> **Nota para Windows PowerShell:** si la política de ejecución restringe `npm.ps1`, ejecuta `npm.cmd install`, `npm.cmd run dev` y `npm.cmd run build`.

---

## Despliegue en Vercel

Configuración estándar utilizada para desplegar el proyecto en **Vercel**:

- **Framework Preset**: `Vite`
- **Build Command**: `npm run build`
- **Output Directory**: `dist`
- **Install Command**: `npm install`
