# KORATEX · Dirección «Brújula de obra» (rediseño dic. 2026)

Sitio vivo e interactivo inspirado en el lenguaje de D&A Lab (Caraqueña Studio, Casa Panza): un boceto técnico que se convierte en obra real con el scroll. Prioridad: marca y productos. Todo el copy procede del brandboard, el brief y el catálogo 2026; no se inventan cifras ni testimonios.

## Recorrido de la portada (`/`)

1. **Carga** (`Loader.tsx`): las 13 estrías de la llana se dibujan trazo a trazo, la plancha verde y la bandera K se asientan, se revela el wordmark y la cortina se abre en diagonal (ángulo de la llana). Una vez por sesión, espera la carga real (tope 3,2 s); sin JavaScript se oculta por CSS a los 5 s.
2. **Hero brújula** (`HeroCompass.tsx`, sticky 330vh / 270vh móvil): compás dibujado a mano (filtro SVG de trazo), 72 marcas de llana que giran lentamente, aguja roja que sigue el cursor, cinco líneas de producto (Adhesivos, Acabados, Estucos, Pinturas, Impermeabilizantes) y el símbolo KORATEX en el centro. Con el scroll el compás gira y crece, una máscara circular revela la foto de obra («del trazo a la obra») y el manifiesto del brandboard se enciende palabra por palabra.
3. **Cinta** roja con las promesas del brandboard.
4. **Catálogo** (`ProductCatalog`, `ProductCard`): filtros en cápsula con indicador deslizante, tarjetas con inclinación 3D al cursor, escenario claro con franja diagonal del color de la línea. Móvil: carrusel con snap y puntos.
5. **Sistema KORATEX®** (`SystemStory`, sticky): pared en 3D CSS (bloque, friso, estuco, pintura) que se despieza con el scroll; cada paso enlaza a su producto.
6. **Calculadora** (`Calculator`): chips de producto con foto, presentación segmentada, Carateo con tabla de pieza × junta, m² o largo × alto, regla 1–500 m² (campo admite hasta 100 000 m²), coma o punto decimal, ± y teclado. Resultado verde con contador animado, WhatsApp directo o traslado al formulario.
7. **Nosotros**: misión, visión, 4 promesas y 5 valores del catálogo.
8. **Contacto**: canales y formulario que arma el mensaje de WhatsApp en vivo (vista previa).
9. **Footer** estilo Caraqueña/Casa Panza: «Hablemos», logo centrado, lema, navegación, redes, franja legal.

## Marca

- Tipografías: Anton (titulares, mayúsculas; el acento rojo usa `skewX(-9deg)` como el wordmark), Montserrat (texto), JetBrains Mono (etiquetas técnicas).
- Colores: naranja `#EF3E2D` (botón `#DD3424`, texto pequeño `#C92A1B` para AA), carbón `#1E1E1E`, gris acero `#6D6E71`, gris claro `#D9D9D9`, verde `#1E6B3A`, papel `#F2F1EF`.
- Símbolo vectorial animable: `src/components/brand/KoratexSymbol.tsx` y `public/brand/koratex-simbolo.svg`. Wordmark recortado del brandboard: `public/brand/koratex-wordmark(-white).png`.
- Fotos de producto: recortadas del catálogo en alta (sin fondo, 1200×1200, base alineada) en `public/img/productos/`.

## Header y botones

- Header en cápsulas flotantes: marca, navegación con píldora deslizante y sección activa, WhatsApp y «Cotizar». Se oculta al bajar y vuelve al subir. Móvil: cápsula «Menú» que abre un panel a pantalla completa (Escape cierra).
- Botones: relleno circular desde el cursor, flecha que gira, efecto magnético (ratón) y ripple al tocar.

## Responsive, accesibilidad y movimiento

- Probado a 320, 390, 768, 1024 y 1440 px sin desbordes. Campos ≥ 16 px (sin zoom en iOS).
- `prefers-reduced-motion`: sin scroll suave, hero y sistema sin fijar, sin animaciones.
- Scroll suave (Lenis) solo con puntero preciso; táctil usa scroll nativo.

## Compartir

`/og-koratex.jpg` (1200×630) con productos reales; Open Graph y Twitter con URL absoluta para la vista previa en WhatsApp.
