import Link from "next/link";
import Image from "next/image";
import { ProductCatalog } from "@/components/ProductCatalog";
import { PackImage } from "@/components/PackImage";
import { PurchaseTools } from "@/components/PurchaseTools";
import { LayerStory } from "@/components/LayerStory";

export const metadata = { alternates: { canonical: "/" } };

export default function Home() {
  return <main id="contenido">
    <section className="shop-hero" aria-labelledby="hero-name"><div className="shop-copy"><p className="family">Adhesivos</p><h1 id="hero-name">Mortero<br />Adhesivo C2</h1><p className="lead">Para instalar cerámica y porcelanato de gran formato.</p></div>
      <PackImage />
      <div className="shop-buy"><dl className="specs"><div><dt>Presentación</dt><dd>Saco de 22,5 kg</dd></div><div><dt>Colores</dt><dd>Blanco o gris</dd></div></dl>
        <div className="actions"><Link className="button" href="/?cotizar=mortero-adhesivo-c2#contacto">Cotizar este producto <span aria-hidden="true">→</span></Link><Link className="textlink" href="/productos/mortero-adhesivo-c2">Ver ficha de producto <span aria-hidden="true">→</span></Link></div>
      </div>
    </section>
    <ProductCatalog /><LayerStory />
    <PurchaseTools acceptsLeads={Boolean(process.env.BLOB_READ_WRITE_TOKEN)}>
      <section id="nosotros" className="about"><div className="about-photo"><Image src="/img/obra/hero-koratex.webp" fill sizes="(max-width: 740px) 100vw, 50vw" alt="Aplicación de mortero con una llana sobre una pared de ladrillos" /></div><div className="about-text"><p className="family">Nosotros</p><h2>Hecho en<br />Venezuela</h2><p>KORATEX Mortero Seco, C.A. fabrica y comercializa materiales para la construcción en Venezuela. Su catálogo reúne morteros, adhesivos, estucos, pinturas e impermeabilizantes.</p><Link className="textlink" href="/#contacto">Hablar con el equipo comercial <span aria-hidden="true">→</span></Link></div></section>
    </PurchaseTools>
  </main>;
}
