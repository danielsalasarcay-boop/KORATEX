# KORATEX · Catálogo de mostrador

Dirección A aprobada por el cliente. La portada vende desde una referencia reconocible. La secuencia comercial es reconocer el empaque, comprobar uso y presentación, consultar la ficha y cotizar. Las láminas originales y la comparación navegable se conservan en `_material/Propuestas-web/`.

## Portada y navegación

- Cabecera blanca con la firma completa del brandboard. Navegación «Productos», «Calculadora», «Nosotros» y «Contacto comercial». En teléfono, botón «Menú» con estado expandido y cierre con Escape.
- Hero «Mortero / Adhesivo C2». Familia «Adhesivos». Texto «Para instalar cerámica y porcelanato de gran formato.» Presentación «Saco de 22,5 kg». Colores «Blanco o gris». Acción principal «Cotizar este producto» y enlace «Ver ficha de producto».
- Hero de escritorio dividido en 51,5 % para texto y 48,5 % para foto. Fondo naranja con un plano gris diagonal bajo el empaque. El frente y el reverso proceden de la página 7 del catálogo. Mantener ambos completos y con su relación de aspecto.
- «Catálogo de productos» con el PDF completo, ocho referencias iniciales y filtros «Todos», «Adhesivos», «Acabados», «Estucos», «Pinturas» e «Impermeabilizantes». Cada referencia enlaza a su propia ficha. Mostrar el número de resultados y mantener el foco al filtrar.
- «¿Cuánto material necesitas?» usa el rendimiento y presentación de la referencia. Para Carateo se usan formato de la pieza, junta y consumo de su tabla. «Cotizar esta cantidad» traslada producto, presentación y unidades. La regla horizontal ajusta de 1 a 500 m² por arrastre, tacto o teclado. El campo admite decimales con coma o punto y los botones ajustan un metro cuadrado. Junto a los controles, el resumen verde identifica el envase, el rendimiento y la cantidad redondeada hacia arriba. En móvil el resumen va inmediatamente debajo de la regla. Los resultados son estimaciones.
- «Nosotros» con fotografía de aplicación existente y titular «Hecho en Venezuela». «Solicita una cotización» prepara una consulta por producto y unidades. La persona revisa el texto y decide si continúa a WhatsApp. El formulario comercial existente se ofrece cuando la recepción está configurada.
- Pie carbón con marca blanca del catálogo, anclas a las secciones, privacidad, términos y vuelta al inicio.

## Tipografía, color y espaciado

Anton Regular para nombres de producto y títulos principales. Montserrat para texto, navegación, especificaciones y controles. Servir las fuentes locales. Título del hero de 56 a 145 px según ancho, interlínea 1,02. Cuerpo base de 16 px con interlínea 1,55. Usar carbón `#1E1E1E` para tinta y botones, naranja `#EF3E2D` para el escenario del saco y el indicador de selección, blanco `#FFFFFF` para el papel, gris `#D9D9D9` para filetes y plano inferior, y verde `#1E6B3A` para el resultado de cálculo. El texto secundario usa `#595B58` y los fondos de lectura `#F2F1EF`.

Ancho máximo 1600 px. Márgenes laterales de 4 % con límites de 22 y 72 px. En las secciones extensas usar espaciado vertical de 60 a 120 px. Mantener esquinas rectas, filetes de un píxel y contraste suficiente para foco y controles. Las fotos de productos provienen de las páginas 4 a 11 del catálogo suministrado. Mostrar el empaque entero dentro de la ventana de imagen.

## Responsive y movimiento

- Desde 1024 px, catálogo a cuatro columnas. Entre 741 y 1023 px, tres columnas. En móvil, dos columnas, márgenes de 17 a 30 px y controles accesibles con el pulgar.
- Hasta 740 px, ordenar el hero por nombre y uso, empaque, especificaciones, cotización y ficha. Foto con altura de 215 a 335 px y botón principal a todo el ancho. Apilar calculadora, nosotros y contacto. Evitar cualquier desbordamiento incluso a 320 px.
- Estado activo de filtros mediante subrayado y `aria-pressed`. Foco visible con contorno de 3 px. Transiciones de color de 160 ms. El scroll respeta el movimiento reducido y los contenidos aparecen sin espera.

## Rutas y aceptación

`/` contiene el recorrido completo. `/productos/[slug]` conserva las ocho URLs, los textos del catálogo, las presentaciones, el cálculo, la consulta por referencia y el PDF técnico descargable. `/privacidad` y `/terminos` mantienen el contenido y las directivas del repositorio. La portada y las ocho fichas aparecen en el sitemap. El resto de reglas de verificación y publicación está en `AGENTS.md`.

## Refinamientos solicitados tras elegir la dirección

El explorador de capas conserva la estética de ficha de producto. Permite separar y reunir soporte, friso, estuco y pintura, rotar con arrastre, botones o teclado y acceder a la referencia de cada acabado. La vista inicial debe ser legible sin movimiento. La carga muestra la marca durante la espera real, sin porcentajes simulados ni un retraso mínimo. El pie separa catálogo, herramientas, contacto y enlaces legales. El favicon `.ico` multirresolución usa el símbolo del brandboard, coherente con las variantes PNG y Apple.
