Proyecto Final — Front-End JS

Sitio web de e-commerce desarrollado como proyecto final para la cursada de **Front-End JS** (Comisión **25020** / **2C 2026**).

## Autoría y cursada
* **Autor:** Juan Bautista Dasseville
* **Cursada / Comisión:** Front-End JS — Comisión 25020 (2C 2026)
* **Repositorio de referencia de la cátedra:** [comision25020_FrontEnd_JS](https://github.com/miguelDocente/comision25020_FrontEnd_JS/tree/main/proyecto)
* **Repositorio del proyecto:** [proyectoFinal_comision25020_FrontEnd_JS](https://github.com/jbdasseville/proyectoFinal_comision25020_FrontEnd_JS)
* **Sitio desplegado (GitHub Pages):** [jbdasseville.github.io/proyectoFinal_comision25020_FrontEnd_JS/proyecto](https://jbdasseville.github.io/proyectoFinal_comision25020_FrontEnd_JS/proyecto/index.html)

## Estructura general del proyecto
* `index.html`: página principal con *hero*, catálogo sugerido dinámico, *banner* promocional, *newsletter* y *footer*.
* `pages/tienda.html`: catálogo de tienda.
* `pages/blog.html`: sección de blog y reseñas con *slider* superior y artículos destacados.
* `pages/acerca-de.html`: información institucional y preguntas frecuentes.
* `pages/contacto.html`: formulario y datos de contacto.
* `pages/carrito.html`: vista del carrito de compras, cálculo de subtotal/total y aplicación de cupón.
* `estilos/` y `script/`: hojas de estilo y scripts del sitio (catálogo aleatorio, interacción y lógica del carrito).
* `img/`: recursos gráficos, logotipos, medios de pago e imágenes de secciones como `img/blog/`.

## Correcciones y ajustes realizados
* **Catálogo aleatorio limitado en la página principal (`index.html`):** Se ajustó el renderizado dinámico en `#productos-sugeridos .productos-container` para mostrar hasta **8 productos** aleatorios (`.slice(0, 8)`), conservando el catálogo completo en la vista de tienda (`pages/tienda.html`), y se eliminó la inclusión duplicada de `script/catalogo.js`.
* **Menú desplegable responsive (`script/menu.js`):** Se incorporó la lógica de apertura y cierre del menú móvil (`#bar`, `#close` y `#navbar`) mediante eventos en el DOM y se vinculó en `index.html`.
* **Enlace al repositorio y rutas del *navbar*:** Se actualizaron las rutas y enlaces de navegación entre páginas y el acceso externo a **Proyecto en GitHub** en las distintas vistas (`index.html`, `pages/tienda.html`, `pages/blog.html`, `pages/acerca-de.html`, `pages/carrito.html`).
* **Navegación y rutas relativas en subpáginas (`pages/*.html`):** Se corrigieron los enlaces del `<header>` en las páginas internas (`carrito.html`, `contacto.html`, etc.) para apuntar correctamente a `../index.html` y `./<vista>.html` en lugar de rutas relativas rotas (`./index.html` o `pages/...`), asignando `class="active"` únicamente a la página activa.
* **Enlace al repositorio y redes sociales:** Se incorporó en el *navbar* el acceso externo a **Proyecto en GitHub** y se envolvieron los íconos de redes sociales del *footer* en enlaces (`<a>`) con `target="_blank" rel="noopener noreferrer"` para abrir en una pestaña nueva.
* **Separación de contenidos entre `blog.html` y `acerca-de.html`:** Se unificó el código correspondiente a la vista de **Blog y Reseñas** en `pages/blog.html` junto con su *slider* rotativo y controles.
* **Imágenes y recursos multimedia:** Se organizaron las imágenes del blog en `proyecto/img/blog/` (como `bolsas1.png`, `bolsas2.jpg`, `bolsas3.jpeg`, `tecnologia.png`, `tecnologia2.jpg`, `tecnologia3.jpeg` y `monitor3.jpg`), actualizando las rutas en `blog.html`, y se ajustó el logotipo (`logo1.png`).
* **IDs y créditos en `carrito.html`:** Se reemplazaron los `id="total"` duplicados por identificadores diferenciados (`subtotal-valor` y `total-valor`) y se actualizaron los créditos del *footer* para reflejar la autoría y el año de la entrega (`2026, Dasseville Juan Bautista`).
