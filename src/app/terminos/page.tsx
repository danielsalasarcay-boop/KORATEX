import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Términos de uso",
  description: "Términos de uso del sitio web de KORATEX.",
  robots: { index: false, follow: true },
};

export default function TermsPage() {
  return <main id="contenido" className="legal wrap"><Link href="/">← Volver a KORATEX</Link><h1>Términos de uso</h1><p>Este sitio presenta información institucional y comercial de KORATEX Mortero Seco, C.A. (RIF J-30805882-3), fabricante y comercializador venezolano de materiales para la construcción.</p><h2>Información de productos</h2><p>Las fotografías, descripciones, guías y herramientas del sitio tienen fines informativos. Las condiciones, aplicaciones, presentaciones, rendimiento y recomendaciones pueden variar por producto y por lote. La ficha técnica vigente y las instrucciones del empaque son la referencia para preparar y aplicar cada material. Si la información técnica todavía no aparece publicada, consúltala con el equipo de KORATEX antes de usar el producto.</p><h2>Calculadora referencial</h2><p>La calculadora ofrece una estimación matemática basada en los valores que introduce el usuario. No sustituye la evaluación del soporte, las condiciones de obra, la ficha técnica ni la asesoría de un profesional.</p><h2>Disponibilidad y contacto</h2><p>El envío de una consulta no constituye una cotización, pedido ni confirmación de disponibilidad. Las condiciones comerciales se confirman directamente con el equipo de KORATEX.</p><h2>Uso del sitio</h2><p>El usuario se compromete a utilizar los formularios con información veraz y a no interferir con la seguridad o el funcionamiento del sitio. Los contenidos de marca, textos, imágenes y diseño pertenecen a sus titulares y no deben reproducirse sin autorización.</p><p>Para consultas, escríbenos al <a href="https://wa.me/584143306733" target="_blank" rel="noreferrer">WhatsApp de KORATEX</a>.</p><p>Última actualización: 15 de diciembre de 2026.</p></main>;
}
