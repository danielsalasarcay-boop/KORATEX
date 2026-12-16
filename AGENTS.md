<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

## Dirección creativa y aprobación

KORATEX fabrica y vende materiales para la construcción en Venezuela. Trabaja desde el brief, el brandboard, el catálogo y los activos autorizados. El cliente tiene la decisión visual final.

- Antes de programar un rediseño, presenta dos direcciones realmente distintas en escritorio y móvil. Explica el hero, la jerarquía, la paleta, la tipografía, la fotografía y la interacción. Recomienda una por su utilidad comercial y espera la elección del cliente.
- Después de la elección, documenta la dirección aprobada en `DESIGN.md` en la raíz, con páginas, copy exacto, tokens, grilla, proporciones, activos, breakpoints, estados, movimiento y criterios de aceptación. Lee `AGENTS.md` y `DESIGN.md` antes de implementar. Pide aprobación para cambios importantes en la dirección elegida.
- Compón cada sección desde el producto y la acción que necesita el comprador. Evita plantillas, numeración y ornamentos de relleno, titulares genéricos, tarjetas, gradientes o efectos utilizados por defecto. Respeta los textos, los envases y el logo. Identifica material pendiente y comprueba los derechos de uso. No inventes afirmaciones, productos, testimonios, cifras, fichas ni imágenes de aplicación.
- Diseña el móvil como una composición propia. Mantén navegación, foco, producto y acción principal accesibles. Define cuándo, cuánto y para qué se mueve cada elemento y su alternativa con `prefers-reduced-motion`.
- Reutiliza el stack y las dependencias justificadas. Protege los datos y secretos. No añadas servicios, costes, integraciones o cambios de infraestructura sin autorización.

## Verificación y entrega

- Levanta el sitio localmente. Revisa capturas reales a 320, 375, 390, 768, 1024 y 1440 px, incluyendo recortes de imágenes, navegación, estados de formularios y errores, teclado, zoom al 200 %, contraste y movimiento reducido. Usa Chromium y Safari cuando estén disponibles. Comprueba rendimiento, carga de imágenes y estabilidad de layout. Objetivo de accesibilidad: WCAG 2.2 AA.
- Corrige defectos verificables y vuelve a comprobarlos. Entrega la URL local, capturas de escritorio y móvil y las pruebas efectivamente ejecutadas. Indica «NO EVALUADO» donde falte evidencia.
- Para la evaluación del sitio real, pondera composición y jerarquía (25), identidad y coherencia (20), experiencia móvil (20), movimiento intencional (15) y accesibilidad, rendimiento y usabilidad (20). El objetivo es 90/100 con evidencia. Los fallos críticos de seguridad, accesibilidad o funcionamiento bloquean la publicación.
- Publica en GitHub o Vercel únicamente con autorización del cliente y conforme al alcance aprobado.

## Indexación

- En páginas legales (términos, privacidad, cookies, reembolsos), de agradecimiento, de prueba o duplicadas, usa `robots: { index: false, follow: true }` y exclúyelas de `sitemap.xml`. Permite el rastreo en `robots.txt` para que el buscador pueda leer la directiva.
- La portada es la entrada principal de marca. Mantén indexables las páginas públicas de contenido real, como productos, nosotros y contacto, y conserva los enlaces legales del footer.
