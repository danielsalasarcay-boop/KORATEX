export type ProductCoverage = {
  presentation: string;
  area: number;
  note: string;
};

export type KoratexProduct = {
  slug: string;
  name: string;
  category: string;
  label: string;
  image: string;
  subtitle: string;
  description: string;
  composition: string;
  presentation: string;
  application: string;
  benefits: string[];
  coverage: ProductCoverage[];
  nextStep: string;
  badges: string[];
  short: string;
};

export const productCategories = ["Todos", "Adhesivos", "Acabados", "Estucos", "Pinturas", "Impermeabilizantes"] as const;

// Brand colour per product line (brandboard: rojo, carbón, verde, gris acero).
export const categoryTone: Record<string, { bg: string; ink: string }> = {
  Adhesivos: { bg: "#EF3E2D", ink: "#fff" },
  Acabados: { bg: "#6D6E71", ink: "#fff" },
  Estucos: { bg: "#1E1E1E", ink: "#fff" },
  Pinturas: { bg: "#1E6B3A", ink: "#fff" },
  Impermeabilizantes: { bg: "#2B2C2E", ink: "#fff" },
};

export const products: KoratexProduct[] = [
  {
    slug: "mortero-adhesivo-c2", name: "Mortero Adhesivo C2", category: "Adhesivos", label: "Alta adherencia · C2", image: "/img/productos/mortero-adhesivo-c2.webp", subtitle: "Adhesivo cementicio C2 de alta resistencia",
    description: "Mortero adhesivo cementicio de altas prestaciones, modificado con látex, para colocar revestimientos con alta exigencia de adherencia.",
    composition: "Cemento Portland, áridos seleccionados, polímeros redispersables (látex) y aditivos hidrófugos.", presentation: "Saco de 22,5 kg (50 lb). Blanco o gris.",
    application: "Cerámicas y porcelanatos de gran formato, piscinas y zonas húmedas, piedra natural de baja absorción, superficies existentes y fachadas.",
    benefits: ["Clasificación C2 de alta adherencia", "Flexible e hidrófugo", "Apto para interiores, exteriores y fachadas", "Permite instalar cerámica sobre cerámica"],
    coverage: [{ presentation: "Saco de 22,5 kg", area: 4.5, note: "Rendimiento referencial: 0,2 m²/kg." }], nextStep: "Para sellar las juntas del revestimiento, el catálogo recomienda Carateo KORATEX.", badges: ["Clasificación C2", "Ultra flexible", "Hidrófugo"], short: "Mortero Adhesivo",
  },
  {
    slug: "carateo-koratex", name: "Carateo KORATEX", category: "Acabados", label: "Juntas · varios colores", image: "/img/productos/carateo-koratex.webp", subtitle: "Relleno de juntas interiores y exteriores",
    description: "Mortero cementicio modificado con polímeros para rellenar y sellar juntas entre cerámicas, porcelanatos y piedras naturales en pisos y paredes.",
    composition: "Cemento Portland, cargas minerales finas, pigmentos estables a la luz y aditivos hidrófugos.", presentation: "Bolsa de 2 kg. Disponible en varios colores.",
    application: "Juntas de revestimientos en pisos y paredes, baños y cocinas, piscinas y otras áreas húmedas.",
    benefits: ["Acabado premium y uniforme", "Alta adherencia y resistencia", "Hidrófugo para interiores y exteriores", "Fácil aplicación y limpieza"],
    coverage: [], nextStep: "El rendimiento se consulta en la tabla del catálogo y depende del formato de la pieza y del ancho de la junta.", badges: ["Acabado premium", "Hidrófugo interior / exterior", "Variedad de colores"], short: "Carateo",
  },
  {
    slug: "friso-pre-listo", name: "Friso Pre Listo", category: "Acabados", label: "Solo agrega agua", image: "/img/productos/friso-pre-listo.webp", subtitle: "Mortero de acabado liso para paredes",
    description: "Mortero seco cementicio para revestir y regularizar paredes de bloque de arcilla o concreto, en interiores y exteriores. Base para estuco y pintura.",
    composition: "Cemento, áridos seleccionados y aditivos poliméricos.", presentation: "Saco de 22,5 kg. Color gris.",
    application: "Revestimiento y regularización de paredes de bloque, arcilla o concreto. Aplicación manual o proyectada con máquina.",
    benefits: ["Acabado liso", "Resistente a la humedad", "Solo agrega agua", "Reduce desperdicios y tiempos de mezcla"],
    coverage: [{ presentation: "Saco de 22,5 kg", area: 3.15, note: "Rendimiento aproximado: 0,14 m²/kg." }], nextStep: "Para perfeccionar y alisar la superficie, aplica Estuco KORATEX o Estuco Constructor.", badges: ["Proyectable manual / máquina", "Acabado liso", "Solo agrega agua"], short: "Friso",
  },
  {
    slug: "estuco-koratex", name: "Estuco KORATEX", category: "Estucos", label: "Acabado liso", image: "/img/productos/estuco-koratex.webp", subtitle: "Mortero de fino acabado para paredes",
    description: "Mortero seco de acabado fino para mezclar y encamisar paredes, dejando superficies lisas y uniformes listas para pintar.",
    composition: "Cemento, carbonatos de calcio seleccionados, aditivos hidrófugos y plastificantes.", presentation: "Saco de 10 kg. Blanco o gris.",
    application: "Sobre Friso Pre Listo, en paredes de bloque de arcilla o concreto, interiores y exteriores.",
    benefits: ["Acabado liso y uniforme listo para pintar", "Ayuda a evitar grietas", "Hidrófugo y flexible", "Reduce la absorción de pintura"],
    coverage: [{ presentation: "Saco de 10 kg", area: 10, note: "Rendimiento aproximado: 1 m²/kg." }], nextStep: "El sistema queda listo para aplicar Pintura Koracolor.", badges: ["Acabado liso", "Solo agrega agua", "Anti grietas y filtraciones"], short: "Estuco",
  },
  {
    slug: "estuco-constructor", name: "Estuco Constructor", category: "Estucos", label: "Nuevo producto", image: "/img/productos/estuco-constructor.webp", subtitle: "Mortero de acabado para paredes",
    description: "Mortero seco de fino acabado para mezclar y encamisar paredes, diseñado como base previa a la pintura.",
    composition: "Cemento, carbonatos de calcio seleccionados, aditivos hidrófugos y plastificantes.", presentation: "Saco de 25 kg. Color blanco.",
    application: "Posterior al Friso Pre Listo, para paredes de bloque de arcilla o concreto en interiores y exteriores.",
    benefits: ["Acabado liso listo para pintar", "Solo agrega agua", "Ayuda a evitar grietas y filtraciones", "Base previa a pintura que favorece el acabado final"],
    coverage: [{ presentation: "Saco de 25 kg", area: 25, note: "Rendimiento aproximado: 1 m²/kg." }], nextStep: "El sistema queda listo para aplicar Pintura Koracolor.", badges: ["Acabado liso", "Solo agrega agua", "Anti grietas y filtraciones"], short: "Estuco Constructor",
  },
  {
    slug: "mate-koracolor", name: "Mate Koracolor", category: "Pinturas", label: "Pintura acrílica · tipo C", image: "/img/productos/mate-koracolor.webp", subtitle: "Pintura acrílica mate base agua",
    description: "Pintura acrílica versátil de acabado mate y buen cubrimiento para proyectos residenciales y comerciales.",
    composition: "Resina estireno-acrílica, dióxido de titanio, cargas minerales seleccionadas y aditivos en base agua.", presentation: "Galón de 3,79 L o cuñete de 15,2 L. Color blanco.",
    application: "Superficies interiores y exteriores de concreto, Friso Pre Listo, Estuco KORATEX y mampostería.",
    benefits: ["Acabado mate que disimula imperfecciones", "Secado rápido y bajo olor", "Fácil aplicación y limpieza con agua", "Solución económica para obras de volumen"],
    coverage: [{ presentation: "Galón de 3,79 L", area: 20, note: "Aprox. 20–25 m² por galón; se calcula con el mínimo del rango." }, { presentation: "Cuñete de 15,2 L", area: 100, note: "Rendimiento aproximado indicado en catálogo." }], nextStep: "Sigue las indicaciones de preparación de superficie y aplicación del envase.", badges: ["Acabado mate", "Excelente cubrimiento", "Base agua"], short: "Mate",
  },
  {
    slug: "supra-koracolor", name: "Supra+ Koracolor", category: "Pinturas", label: "Pintura acrílica premium", image: "/img/productos/supra-koracolor.webp", subtitle: "Pintura acrílica premium para interiores y exteriores",
    description: "Pintura acrílica de acabado premium, mayor durabilidad y resistencia a la intemperie.",
    composition: "Resina acrílica pura reforzada, dióxido de titanio, cargas minerales finas y aditivos antihongos resistentes a rayos UV, en base agua.", presentation: "Galón de 3,79 L o cuñete de 15,2 L. Color blanco.",
    application: "Fachadas y superficies interiores y exteriores expuestas a la intemperie, sobre concreto, Friso Pre Listo, Estuco KORATEX y mampostería.",
    benefits: ["Alta durabilidad y resistencia al clima", "Acabado premium uniforme y sedoso", "Resistente a hongos y lavable", "Conserva el color ante la exposición solar"],
    coverage: [{ presentation: "Galón de 3,79 L", area: 50, note: "Aprox. 50–55 m² por galón; se calcula con el mínimo del rango." }, { presentation: "Cuñete de 15,2 L", area: 200, note: "Aprox. 200–220 m² por cuñete; se calcula con el mínimo del rango." }], nextStep: "Sigue las indicaciones de preparación de superficie y aplicación del envase.", badges: ["Calidad premium", "Resiste el clima", "Lavable · anti-hongos"], short: "Supra+",
  },
  {
    slug: "ama-flex", name: "Ama-Flex Amalgol KORATEX", category: "Impermeabilizantes", label: "Membrana elastomérica", image: "/img/productos/ama-flex.webp", subtitle: "Pintura impermeabilizante elastomérica",
    description: "Pintura impermeabilizante acrílica de alta elasticidad para proteger techos y superficies expuestas, con aislamiento térmico indicado de hasta 15 %.",
    composition: "Resina elastomérica, pigmentos reflectivos, cargas minerales y aditivos fungicidas, en base agua.", presentation: "Galón de 3,78 L o cuñete de 18,72 L. Blanco o gris.",
    application: "Techos, losas, terrazas y superficies de concreto con pendiente adecuada.",
    benefits: ["Membrana elástica e impermeable continua", "Aislamiento térmico indicado de hasta 15 %", "Resistente a la intemperie y rayos UV", "Aplicación con rodillo o brocha"],
    coverage: [{ presentation: "Galón de 3,78 L", area: 7, note: "Rendimiento aproximado: 7 m² por galón." }, { presentation: "Cuñete de 18,72 L", area: 35, note: "Rendimiento aproximado: 35 m² por cuñete." }], nextStep: "Revisa en el envase los tiempos de secado y las condiciones de aplicación.", badges: ["Membrana elástica", "Aísla hasta 15 %", "Resiste la dilatación"], short: "Ama-Flex",
  },
];

export function getProduct(slug: string) {
  return products.find((product) => product.slug === slug);
}
