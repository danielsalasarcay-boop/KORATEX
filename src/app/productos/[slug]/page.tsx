import Link from "next/link";
import { notFound } from "next/navigation";
import type { CSSProperties } from "react";
import type { Metadata } from "next";
import { categoryTone, getProduct, products } from "@/data/products";
import { site, whatsappLink } from "@/data/site";
import { ProductCard } from "@/components/ProductCard";
import { ProductHeroImage } from "@/components/ProductHeroImage";
import { Arrow, WhatsAppIcon } from "@/components/SiteHeader";

type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() { return products.map(({ slug }) => ({ slug })); }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = getProduct(slug);
  if (!p) return { title: "Producto no encontrado", robots: { index: false, follow: true } };
  const image = `${site.url}${p.image}`;
  return {
    title: p.name,
    description: `${p.subtitle}. ${p.description}`.slice(0, 160),
    alternates: { canonical: `/productos/${slug}` },
    openGraph: { type: "website", url: `${site.url}/productos/${slug}`, title: `${p.name} | KORATEX`, description: p.subtitle, images: [{ url: image, width: 1200, height: 1200, alt: `Empaque de ${p.name}` }] },
    twitter: { card: "summary_large_image", title: `${p.name} | KORATEX`, description: p.subtitle, images: [image] },
  };
}

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  const p = getProduct(slug);
  if (!p) notFound();
  const tone = categoryTone[p.category];
  const related = products.filter(x => x.slug !== p.slug).sort((a, b) => Number(b.category === p.category) - Number(a.category === p.category)).slice(0, 4);
  const facts: [string, string][] = [
    ["Aplicación", p.application],
    ["Composición", p.composition],
    ["Presentación", p.presentation],
    ["Rendimiento", p.coverage.length ? p.coverage.map(c => `${c.presentation}: ${c.note}`).join(" ") : "Según el formato de la pieza y el ancho de la junta. Usa la calculadora para estimarlo."],
  ];
  const jsonLd = {
    "@context": "https://schema.org", "@type": "Product", name: p.name, description: p.description, image: `${site.url}${p.image}`,
    brand: { "@type": "Brand", name: "KORATEX" }, category: p.category, manufacturer: { "@type": "Organization", name: site.legalName },
  };

  return (
    <main id="contenido" className="pdp" style={{ "--tone": tone.bg } as CSSProperties}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <section className="pdp-hero">
        <div className="wrap pdp-grid">
          <div className="pdp-copy">
            <nav className="crumbs" aria-label="Ruta"><Link href="/">Inicio</Link><span aria-hidden="true">/</span><Link href="/#productos">Productos</Link><span aria-hidden="true">/</span><span aria-current="page">{p.short}</span></nav>
            <p className="pdp-cat"><i />{p.category}</p>
            <h1 className="pdp-title">{p.name}</h1>
            <p className="pdp-sub">{p.subtitle}</p>
            <ul className="pdp-badges">{p.badges.map(b => <li key={b}>{b}</li>)}</ul>
            <p className="pdp-desc">{p.description}</p>
            <div className="pdp-actions">
              <a className="btn btn-red" href={whatsappLink(`Hola, KORATEX. Quisiera cotizar ${p.name} (${p.presentation.split(".")[0]}).`)} target="_blank" rel="noreferrer" data-magnetic>
                <span className="btn-icon btn-icon-lead" aria-hidden="true"><WhatsAppIcon size={18} /></span><span className="btn-label">Cotizar por WhatsApp</span>
              </a>
              <Link className="btn btn-ghost" href={`/?calcular=${p.slug}#calculadora`} data-magnetic><span className="btn-label">Calcular cantidad</span><span className="btn-icon" aria-hidden="true"><Arrow /></span></Link>
            </div>
            <a className="link-arrow" href={`/docs/productos/${p.slug}.pdf`} download>Descargar ficha técnica (PDF) <span aria-hidden="true">↓</span></a>
          </div>
          <ProductHeroImage src={p.image} alt={`Empaque de ${p.name}`} />
        </div>
      </section>

      <section className="pdp-info wrap" aria-labelledby="info-title">
        <h2 id="info-title" className="display display-sm">Información <em>técnica</em></h2>
        <div className="pdp-facts">
          {facts.map(([k, v]) => <div key={k} className="fact reveal"><h3>{k}</h3><p>{v}</p></div>)}
          <div className="fact reveal"><h3>Características</h3><ul>{p.benefits.map(b => <li key={b}>{b}</li>)}</ul></div>
          <div className="fact fact-next reveal"><h3>Sistema KORATEX®</h3><p>{p.nextStep}</p></div>
        </div>
      </section>

      <section className="pdp-related" aria-labelledby="rel-title">
        <div className="wrap"><h2 id="rel-title" className="display display-sm">También te puede <em>servir</em></h2></div>
        <div className="pgrid pgrid-4">{related.map((r, i) => <ProductCard key={r.slug} product={r} index={i} />)}</div>
      </section>
    </main>
  );
}
