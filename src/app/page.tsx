"use client";

import { FormEvent, useEffect, useMemo, useState } from "react";
import Image from "next/image";
import { Loader } from "@/components/Loader";
import { LayerStory } from "@/components/LayerStory";
import { BuildReveal } from "@/components/BuildReveal";
import { Calculator } from "@/components/Calculator";
import { ProductCard } from "@/components/ProductCard";
import { products, productCategories } from "@/data/products";

function Arrow({ diagonal = false }: { diagonal?: boolean }) {
  return <span aria-hidden="true" className="arrow">{diagonal ? "↗" : "→"}</span>;
}

export default function Home() {
  const [category, setCategory] = useState("Todos");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [formState, setFormState] = useState("idle");
  const visibleProducts = useMemo(() => category === "Todos" ? products : products.filter((product) => product.category === category), [category]);

  useEffect(() => {
    const header = document.querySelector(".site-header");
    const updateHeader = () => header?.classList.toggle("is-scrolled", window.scrollY > 24);
    updateHeader();
    window.addEventListener("scroll", updateHeader, { passive: true });
    return () => window.removeEventListener("scroll", updateHeader);
  }, []);


  async function submitLead(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formElement = event.currentTarget;
    setFormState("sending");
    const form = new FormData(formElement);
    try {
      const response = await fetch("/api/leads", { method: "POST", body: form });
      if (!response.ok) throw new Error("No se pudo enviar");
      const result = await response.json() as { demo?: boolean };
      setFormState(result.demo ? "demo" : "sent");
      formElement.reset();
    } catch {
      setFormState("error");
    }
  }

  return (
    <>
    <Loader />
    <main>
      <div className="announcement"><span className="announcement-dot" /> Soluciones que construyen futuro <span className="announcement-right">Fabricado en Venezuela <span aria-hidden="true">↗</span></span></div>
      <header className="site-header">
        <a href="#inicio" className="brand" aria-label="KORATEX, inicio"><Image className="brand-logo" src="/koratex-logo.webp" alt="KORATEX Mortero Seco" width={84} height={80} priority /></a>
        <button className="menu-toggle" onClick={() => setMobileOpen(!mobileOpen)} aria-expanded={mobileOpen} aria-controls="primary-navigation" aria-label={mobileOpen ? "Cerrar índice" : "Abrir índice"}><span /><span /><b>{mobileOpen ? "CERRAR" : "ÍNDICE"}</b></button>
        <nav id="primary-navigation" className={mobileOpen ? "main-nav open" : "main-nav"} aria-label="Navegación principal">
          <a href="#productos" onClick={() => setMobileOpen(false)}>Productos</a><a href="#sistema" onClick={() => setMobileOpen(false)}>Encuentra tu solución</a><a href="#calculadora" onClick={() => setMobileOpen(false)}>Calcula tu obra</a>
        </nav>
        <a className="header-cta" href="#contacto">Hablemos de tu proyecto <Arrow diagonal /></a>
      </header>

      <BuildReveal />

      <LayerStory />

      <section className="products-section section-pad" id="productos">
        <div className="section-heading"><div><div className="eyebrow"><span /> HECHOS PARA TU OBRA</div><h2>Elige bien.<br /><em>Construye mejor.</em></h2></div><p>Compara usos, presentaciones y rendimientos. Cada producto te lleva a su ficha y a la información del catálogo.</p></div>
        <div className="catalog-controls"><div className="filter-list" role="group" aria-label="Filtrar productos">{productCategories.map((item) => <button key={item} className={category === item ? "filter active" : "filter"} onClick={() => setCategory(item)}>{item}</button>)}</div><span className="catalog-count">{String(visibleProducts.length).padStart(2, "0")} PRODUCTOS</span></div>
        <div className="product-grid">{visibleProducts.map((product) => <ProductCard key={product.slug} product={product} index={products.indexOf(product)} />)}</div>
        <div className="catalog-bottom"><span>¿No sabes cuál elegir?</span><a className="text-link" href="#contacto">Conversa con un asesor <Arrow /></a></div>
      </section>

      <section className="benefit-band" aria-label="Ventajas de elegir KORATEX"><div className="benefit-heading"><span className="eyebrow light"><span /> RESPALDO PARA CADA ETAPA</span><h2>Menos dudas.<br /><em>Mejor acabado.</em></h2></div><div className="benefit-list"><article><span>01</span><div><b>El producto indicado</b><p>Encuentra opciones para pegar, alisar, pintar y proteger.</p></div></article><article><span>02</span><div><b>Rendimientos a la vista</b><p>Planifica materiales con referencias claras del catálogo.</p></div></article><article><span>03</span><div><b>Atención directa</b><p>Consulta al equipo KORATEX sobre tu obra y sus necesidades.</p></div></article></div><a href="#calculadora" className="benefit-link">Planifica tu compra <Arrow /></a></section>

      <Calculator />

      <section className="contact-section section-pad" id="contacto"><div className="contact-copy"><div className="eyebrow"><span /> HABLEMOS DE TU PROYECTO</div><h2>¿Construimos<br /><em>algo juntos?</em></h2><p>Déjanos tus datos y cuéntanos qué necesitas. Nuestro equipo comercial podrá orientarte sobre productos y disponibilidad.</p><div className="contact-aside"><span>01 / ASESORÍA COMERCIAL</span><span>02 / CONSULTA DE PRODUCTOS</span><span>03 / ATENCIÓN A DISTRIBUIDORES</span></div></div><form className="lead-form" onSubmit={submitLead}><div className="form-title"><span>CUÉNTANOS UN POCO</span><span>✳</span></div><label className="honeypot" aria-hidden="true">Deja este campo vacío<input name="website" tabIndex={-1} autoComplete="off" /></label><label>Nombre y apellido<input name="name" autoComplete="name" required placeholder="Tu nombre" /></label><div className="form-row"><label>Correo electrónico<input name="email" type="email" autoComplete="email" required placeholder="tunombre@correo.com" /></label><label>Teléfono<input name="phone" type="tel" autoComplete="tel" required placeholder="+58 412 000 0000" /></label></div><label>¿Cómo podemos ayudarte?<select name="interest" defaultValue=""><option value="" disabled>Selecciona una opción</option><option>Información de productos</option><option>Asesoría técnica</option><option>Quiero distribuir KORATEX</option><option>Otro proyecto</option></select></label><label>Cuéntanos más<textarea name="message" rows={3} placeholder="Producto, tipo de obra o consulta" /></label><label className="consent"><input type="checkbox" name="privacyConsent" required value="yes" /><span>He leído y acepto el tratamiento de mis datos para atender esta solicitud, según la <a href="/privacidad">Política de privacidad</a>.</span></label><label className="consent"><input type="checkbox" name="marketingConsent" value="yes" /><span>Quiero recibir novedades, recomendaciones y comunicaciones comerciales de KORATEX. Puedo retirar mi consentimiento cuando quiera.</span></label><button className="button button-dark" type="submit" disabled={formState === "sending"}>{formState === "sending" ? "Enviando…" : "Enviar mi solicitud"}<Arrow /></button><p className={`form-feedback ${formState}`} aria-live="polite">{formState === "sent" ? "¡Gracias! Recibimos tu solicitud." : formState === "demo" ? "Formulario de demostración: activa el almacenamiento de prospectos antes de publicar." : formState === "error" ? "No pudimos enviar el formulario. Intenta de nuevo en unos minutos o escríbenos por WhatsApp." : "Tus datos se usarán para atender esta solicitud."}</p></form></section>

      <footer className="footer" id="contacto-koratex">
        <div className="footer-contact">
          <div className="footer-contact-title"><span>04 — CONTACTO</span><h2>Hablemos de<br /><em>tu obra.</em></h2></div>
          <nav className="footer-contact-links" aria-label="Contacto directo">
            <a href="https://wa.me/584143306733" target="_blank" rel="noreferrer"><span>WHATSAPP</span><b>+58 414 330 6733 <Arrow diagonal /></b></a>
            <a href="https://www.instagram.com/koratexve/" target="_blank" rel="noreferrer"><span>INSTAGRAM</span><b>@koratexve <Arrow diagonal /></b></a>
            <a href="#productos"><span>CATÁLOGO</span><b>Explorar productos <Arrow diagonal /></b></a>
          </nav>
        </div>
        <div className="footer-main">
          <div className="footer-location"><a href="#inicio" className="footer-brand" aria-label="KORATEX, volver al inicio"><Image src="/koratex-logo.webp" alt="KORATEX Mortero Seco" width={84} height={80} /></a><span>VENEZUELA<br />MORTERO SECO, C.A.</span></div>
          <nav className="footer-links" aria-label="Navegación del pie"><a href="#productos">PRODUCTOS</a><a href="#sistema">APLICACIÓN</a><a href="#calculadora">CALCULADORA</a><a href="#contacto">ASESORÍA</a></nav>
          <a className="footer-top" href="#inicio">VOLVER ARRIBA ↑</a>
        </div>
        <div className="footer-bottom"><span>© 2027 KORATEX MORTERO SECO, C.A.</span><div><a href="/privacidad">PRIVACIDAD</a><a href="/terminos">TÉRMINOS</a></div><span>HECHO EN VENEZUELA</span></div>
      </footer>

      <aside className="social-float" aria-label="Redes sociales y contacto"><a className="whatsapp" href="https://wa.me/584143306733" target="_blank" rel="noreferrer" aria-label="Escribir a KORATEX por WhatsApp" title="WhatsApp KORATEX"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.52 3.48A11.82 11.82 0 0 0 12.1 0C5.55 0 .22 5.32.22 11.87c0 2.09.55 4.13 1.6 5.92L.12 24l6.36-1.67a11.9 11.9 0 0 0 5.61 1.43h.01c6.54 0 11.87-5.33 11.87-11.88 0-3.17-1.23-6.15-3.45-8.4ZM12.1 21.73a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.77.99 1.01-3.67-.24-.38a9.83 9.83 0 0 1-1.51-5.21c0-5.46 4.45-9.9 9.92-9.9a9.85 9.85 0 0 1 7.02 2.91 9.85 9.85 0 0 1 2.9 7.02c0 5.46-4.45 9.9-9.94 9.9Zm5.44-7.42c-.3-.15-1.77-.87-2.04-.97-.28-.1-.48-.15-.68.15-.2.3-.78.97-.96 1.17-.18.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.47-.88-.78-1.48-1.75-1.66-2.05-.18-.3-.02-.46.13-.61.14-.13.3-.35.45-.53.15-.18.2-.3.3-.5.1-.2.05-.38-.02-.53-.08-.15-.68-1.63-.93-2.23-.25-.58-.5-.5-.68-.51l-.58-.01c-.2 0-.53.08-.8.38-.28.3-1.06 1.03-1.06 2.5 0 1.48 1.08 2.91 1.23 3.11.15.2 2.13 3.26 5.16 4.57.72.31 1.28.5 1.72.64.72.23 1.38.2 1.9.12.58-.09 1.77-.73 2.02-1.43.25-.7.25-1.3.18-1.43-.08-.12-.28-.2-.58-.35Z" /></svg></a><a className="instagram" href="https://www.instagram.com/koratexve/" target="_blank" rel="noreferrer" aria-label="Visitar Instagram de KORATEX" title="Instagram @koratexve"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7.8 2h8.4A5.8 5.8 0 0 1 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8A5.8 5.8 0 0 1 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2Zm0 2A3.8 3.8 0 0 0 4 7.8v8.4A3.8 3.8 0 0 0 7.8 20h8.4a3.8 3.8 0 0 0 3.8-3.8V7.8A3.8 3.8 0 0 0 16.2 4H7.8Zm4.2 3a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6Zm5.2-3.5a1.2 1.2 0 1 1 0 2.4 1.2 1.2 0 0 1 0-2.4Z" /></svg></a></aside>

    </main>
    </>
  );
}
