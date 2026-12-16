import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getProduct, products } from "@/data/products";

type Props = { params: Promise<{slug: string}> };
export function generateStaticParams() { return products.map(({slug}) => ({slug})); }
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) return {title:"Producto no encontrado",robots:{index:false,follow:true}};
  return {title:product.name, description:product.description, alternates:{canonical:`/productos/${slug}`}, openGraph:{title:`${product.name} | KORATEX`,description:product.subtitle,images:[product.image]}};
}
export default async function ProductPage({params}: Props) {
  const {slug}=await params;
  const p=getProduct(slug);
  if (!p) notFound();
  const facts = [
    ["Aplicación", p.application], ["Composición",p.composition], ["Características",p.benefits.join(" · ")],
    ["Rendimiento",p.coverage.length ? p.coverage.map(c => `${c.presentation}. ${c.note}`).join(" ") : "Consulta la tabla del catálogo según el formato de la pieza y el ancho de junta."],
    ["Recomendación del catálogo",p.nextStep],
  ];
  return <main id="contenido" className="product-page"><div className="wrap trail"><Link href="/#productos">← Catálogo de productos</Link></div>
    <section className="detail-layout wrap"><div className="detail-picture"><Image src={p.image} alt={`Empaque de ${p.name}`} fill sizes="(max-width: 740px) 90vw, 40vw" preload /></div>
      <div className="detail-copy"><p className="family">{p.category}</p><h1>{p.name}</h1><p className="lead">{p.subtitle}</p><p>{p.description}</p><dl className="data-row"><dt>Presentación</dt><dd>{p.presentation}</dd></dl><div className="actions"><Link className="button" href={`/?cotizar=${slug}#contacto`}>Cotizar este producto <span aria-hidden="true">→</span></Link><Link className="textlink" href={`/?calcular=${slug}#calculadora`}>Calcular cantidad <span aria-hidden="true">→</span></Link></div></div>
    </section><section className="details wrap"><h2>Información de producto</h2><dl>{facts.map(([name,value])=><div key={name}><dt>{name}</dt><dd>{value}</dd></div>)}</dl><a className="button" href={`/docs/productos/${slug}.pdf`} download>Descargar página técnica (PDF) ↓</a></section>
  </main>;
}
