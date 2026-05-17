# Dashboard Administrativo — Actividad 3

Descripción
-----------

Este repositorio contiene una maqueta (proyecto estático) de un Dashboard administrativo educativo creado como parte de la Actividad 3 del taller práctico. El objetivo es demostrar el uso de HTML5, CSS3 (Grid y Flexbox), y JavaScript para construir una interfaz responsive con visualización de datos y buenas prácticas de estructura y accesibilidad.

Tecnologías
-----------

- HTML5 (semántico): `header`, `nav`, `aside`, `main`, `footer`.
- CSS3: variables CSS, Grid Layout (áreas nombradas), Flexbox, media queries y transiciones.
- Bootstrap 5 (CDN): utilidades y componentes ligeros.
- Bootstrap Icons (CDN): iconografía vectorial.
- Chart.js (CDN): gráficos (líneas, barras, doughnut).
- JavaScript (vanilla): `script.js` para el menú móvil y la inicialización de gráficos.

Capturas de pantalla
---------------------

Escritorio

![Escritorio](evidencias/escritorio.jpg)

Tablet

![Tablet](evidencias/tablet.jpg)

Móvil

![Móvil](evidencias/celular.jpg)

Decisiones de diseño
----------------------------

- Estructura con `grid-template-areas` para separar visualmente `header`, `sidebar`, `main` y `footer` y permitir re-flujo sencillo en breakpoints.
- Sidebar fijo en escritorio y convertido a panel deslizable en móvil (botón hamburguesa + overlay) para ahorrar espacio en pantallas pequeñas.
- Cards informativas y tarjetas de gráfico con `box-shadow` y `border-radius` para jerarquía visual y legibilidad.
- Gráficos con `Chart.js` inicializados en `script.js` y `maintainAspectRatio: false` para que ocupen el contenedor responsivamente.
- Uso de variables CSS (`:root`) para centralizar la paleta de colores y facilitar cambios visuales.

Accesibilidad
-------------

- Semántica: uso de `header`, `nav`, `main`, `aside` y `footer` para mejorar navegación por lectores de pantalla.
- Alternativas textuales: todas las imágenes incluyen `alt` y, cuando corresponde, `title` para tooltip adicional.
- Controles accesibles: el botón hamburguesa es un `button` con `aria-controls` y `aria-expanded` para indicar estado a AT.
- Overlay gestionado con `aria-hidden` para marcar su visibilidad cuando el panel móvil está abierto.
- Iconos decorativos tienen `aria-hidden="true"` y los enlaces/acciones relevantes mantienen `aria-label` para describir su acción.


Cómo ver el proyecto
--------------------

1. Clona o descarga este repositorio.
2. Abre `index.html` en tu navegador (no se requiere servidor). Para evitar caché, recarga con Ctrl+F5.



