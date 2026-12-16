import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowRight, Download, ChevronLeft } from "lucide-react";
import { getProduct, products } from "@/data/products";

type ProductPageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return products.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) return { title: "Producto no encontrado" };
  return {
    title: product.name,
    description: `${product.subtitle}. Presentación, aplicación y rendimiento referencial de ${product.name}, según el catálogo de KORATEX.`,
    openGraph: { title: `${product.name} | KORATEX`, description: product.subtitle, images: [product.image] },
  };
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();

  const downloadUrl = `/docs/productos/${product.slug}.pdf`;
  const whatsappMessage = encodeURIComponent(`Hola KORATEX, quisiera información sobre ${product.name}.`);

  return (
    <main className="product-page">
      <header className="product-page-header"><Link className="product-back" href="/#productos"><ChevronLeft size={16} /> Productos</Link><Link className="product-page-brand" href="/" aria-label="KORATEX, inicio"><Image src="/koratex-logo.webp" alt="KORATEX Mortero Seco" width={64} height={62} /></Link><a className="product-page-contact" href="/#contacto">Habla con un asesor <ArrowRight size={15} /></a></header>
      <section className="product-hero">
        <div className="product-hero-copy"><div className="eyebrow"><span /> {product.category.toUpperCase()}</div><p className="product-kicker">{product.label}</p><h1>{product.name}</h1><p className="product-subtitle">{product.subtitle}</p><p className="product-description">{product.description}</p><div className="product-hero-actions"><a className="button button-dark" href={downloadUrl} download>Descargar página técnica <Download size={15} /></a><a className="product-whatsapp" href={`https://wa.me/584143306733?text=${whatsappMessage}`} target="_blank" rel="noreferrer">Consultar por WhatsApp <ArrowRight size={15} /></a></div></div>
        <div className="product-hero-image"><span className="product-hero-number">K / {String(products.indexOf(product) + 1).padStart(2, "0")}</span><Image src={product.image} alt={`Empaque de ${product.name}`} fill sizes="(max-width: 760px) 90vw, 45vw" priority /></div>
      </section>
      <section className="product-facts"><article><span>PRESENTACIÓN</span><p>{product.presentation}</p></article><article><span>CAMPO DE APLICACIÓN</span><p>{product.application}</p></article><article><span>RENDIMIENTO</span><p>{product.coverage.length ? product.coverage.map((item) => `${item.note} (${item.presentation})`).join(" ") : "Consulta la tabla del catálogo: depende del formato de la pieza y del ancho de la junta."}</p></article></section>
      <section className="product-detail-grid"><div><div className="eyebrow"><span /> DATOS DEL PRODUCTO</div><h2>Especificaciones<br /><em>del catálogo.</em></h2><div className="spec-row"><span>COMPOSICIÓN</span><p>{product.composition}</p></div><div className="spec-row"><span>PRESENTACIÓN Y COLOR</span><p>{product.presentation}</p></div><div className="spec-row"><span>APLICACIÓN</span><p>{product.application}</p></div><div className="product-next-step"><span>SIGUIENTE PASO DEL SISTEMA</span><p>{product.nextStep}</p></div></div><div className="product-benefits"><span>VENTAJAS PUBLICADAS</span>{product.benefits.map((benefit, index) => <div className="benefit-row" key={benefit}><span>{String(index + 1).padStart(2, "0")}</span><p>{benefit}</p></div>)}<a className="technical-download" href={downloadUrl} download><span><Download size={18} /> Página técnica del catálogo (PDF)</span><ArrowRight size={17} /></a><small>El catálogo adjunto contiene la información técnica publicada por KORATEX para este producto.</small></div></section>
      <section className="product-use"><div><div className="eyebrow light"><span /> GUÍA DE USO RESPONSABLE</div><h2>Prepara. Mezcla.<br /><em>Aplica bien.</em></h2><p>Consulta la página técnica descargable y las instrucciones impresas en el envase antes de comenzar. La preparación, proporciones, herramientas y tiempos pueden variar según el producto y las condiciones de la obra.</p></div><div className="use-steps"><article><span>01</span><div><b>Prepara el soporte</b><p>Comprueba en la página técnica las condiciones de superficie indicadas para este producto.</p></div></article><article><span>02</span><div><b>Sigue la ficha del producto</b><p>Usa las proporciones, herramientas y tiempos especificados en el envase y en el catálogo.</p></div></article><article><span>03</span><div><b>Aplica con protección</b><p>Respeta las recomendaciones de seguridad del envase y las condiciones de aplicación.</p></div></article></div></section>
      <section className="product-video"><div><div className="eyebrow"><span /> VIDEO DE APLICACIÓN</div><h2>Aprende a usarlo<br /><em>paso a paso.</em></h2><p>Los tutoriales oficiales de aplicación se incorporarán a esta ficha a medida que KORATEX los publique.</p></div><div className="video-placeholder"><span className="video-play">▶</span><span>TUTORIAL OFICIAL · EN PREPARACIÓN</span></div></section>
      <section className="product-more"><div><span>¿TIENES UNA OBRA EN MARCHA?</span><h2>Te ayudamos a elegir<br />la solución correcta.</h2></div><a className="button button-lime" href={`https://wa.me/584143306733?text=${whatsappMessage}`} target="_blank" rel="noreferrer">Escribir a KORATEX <ArrowRight size={15} /></a></section>
      <footer className="product-footer"><Link href="/" aria-label="KORATEX, inicio"><Image src="/koratex-logo.webp" alt="KORATEX" width={62} height={60} /></Link><span>HECHO EN VENEZUELA PARA OBRAS QUE PERDURAN</span><Link href="/#productos">Volver a productos ↑</Link></footer>
    </main>
  );
}
