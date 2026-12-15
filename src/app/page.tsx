"use client";

import { FormEvent, useEffect, useMemo, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import { Loader } from "@/components/Loader";
import { ProductCard } from "@/components/ProductCard";
import { products, productCategories } from "@/data/products";

function Arrow({ diagonal = false }: { diagonal?: boolean }) {
  return <span aria-hidden="true" className="arrow">{diagonal ? "↗" : "→"}</span>;
}

export default function Home() {
  const [category, setCategory] = useState("Todos");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [area, setArea] = useState(20);
  const [calculatorProduct, setCalculatorProduct] = useState(products[0].slug);
  const [calculatorOption, setCalculatorOption] = useState(0);
  const [formState, setFormState] = useState("idle");
  const visibleProducts = useMemo(() => category === "Todos" ? products : products.filter((product) => product.category === category), [category]);
  const activeCalculatorProduct = products.find((product) => product.slug === calculatorProduct) ?? products[0];
  const activeCoverage = activeCalculatorProduct.coverage[calculatorOption] ?? activeCalculatorProduct.coverage[0];
  const units = activeCoverage && area > 0 ? Math.ceil(area / activeCoverage.area) : null;

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      document.documentElement.classList.add("motion-ready");
      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: ".reveal-story",
          start: "top top",
          end: "+=125%",
          scrub: 0.8,
          anticipatePin: 1,
        },
      });
      timeline
        .to(".reveal-window", { clipPath: "circle(75% at 50% 50%)", ease: "none" })
        .to(".reveal-copy", { y: 0, opacity: 1, ease: "none" }, 0.32)
        .to(".reveal-marker", { rotation: 90, ease: "none" }, 0);
      return () => document.documentElement.classList.remove("motion-ready");
    });
    return () => media.revert();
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
        <a href="#inicio" className="brand" aria-label="KORATEX, inicio"><span className="brand-symbol">K<span className="brand-spark">✳</span></span><span className="brand-word">KORATEX<small>MORTERO SECO</small></span></a>
        <button className="menu-toggle" onClick={() => setMobileOpen(!mobileOpen)} aria-expanded={mobileOpen} aria-label="Abrir menú"><span /><span /></button>
        <nav className={mobileOpen ? "main-nav open" : "main-nav"} aria-label="Navegación principal">
          <a href="#productos" onClick={() => setMobileOpen(false)}>Productos</a><a href="#metodo" onClick={() => setMobileOpen(false)}>Cómo se usa</a><a href="#nosotros" onClick={() => setMobileOpen(false)}>Nosotros</a>
        </nav>
        <a className="header-cta" href="#contacto">Hablemos de tu proyecto <Arrow diagonal /></a>
      </header>

      <section className="hero" id="inicio">
        <div className="hero-photo" role="img" aria-label="Manos trabajando en una obra de construcción" />
        <div className="hero-shade" />
        <div className="hero-grid" aria-hidden="true" />
        <div className="hero-copy">
          <div className="eyebrow light"><span /> MATERIALES PARA CONSTRUIR MEJOR</div>
          <h1>La confianza<br />se <em>construye</em><br />desde la mezcla.</h1>
          <p>Soluciones para cada etapa de tu obra. Calidad que se siente en cada acabado.</p>
          <div className="hero-actions"><a className="button button-lime" href="#productos">Explorar productos <Arrow /></a><a className="text-link light-link" href="#metodo">Aprende a aplicarlos <Arrow diagonal /></a></div>
        </div>
        <div className="hero-foot"><span>01 — 08</span><span className="hero-scroll">DESLIZA PARA DESCUBRIR <span>↓</span></span><span>VENEZUELA · 2027</span></div>
      </section>

      <section className="reveal-story" aria-label="La transformación de una obra">
      <div className="reveal-stage">
          <div className="reveal-before"><Image src="/img/obra/obra-ladrillo.webp" alt="Pared de ladrillo durante la construcción" fill sizes="100vw" priority /><span className="reveal-caption">TODO COMIENZA CON UNA BUENA BASE</span></div>
          <div className="reveal-window"><div className="reveal-after"><div className="reveal-copy"><span>UNA CAPA A LA VEZ · KORATEX</span><h2>De la estructura<br />al <em>acabado.</em></h2><p>El producto correcto y una aplicación cuidadosa transforman cada etapa de tu obra.</p><a href="#productos" className="button button-dark">Encuentra tu solución <Arrow /></a></div><div className="reveal-pack"><Image src="/img/productos/friso-pre-listo.webp" alt="Empaque de Friso Pre Listo KORATEX" fill sizes="36vw" /></div><span className="reveal-finish">FRISO PRE LISTO · ACABADOS</span></div></div>
          <span className="reveal-marker" aria-hidden="true">✳</span>
          <span className="reveal-progress">DESLIZA PARA VER LA TRANSFORMACIÓN <span>↓</span></span>
        </div>
      </section>

      <section className="products-section section-pad" id="productos">
        <div className="section-heading"><div><div className="eyebrow"><span /> NUESTRO PORTAFOLIO</div><h2>Lo que tu obra<br /><em>necesita.</em></h2></div><p>Desde la primera capa hasta el último detalle, encuentra una solución pensada para avanzar contigo.</p></div>
        <div className="catalog-controls"><div className="filter-list" role="group" aria-label="Filtrar productos">{productCategories.map((item) => <button key={item} className={category === item ? "filter active" : "filter"} onClick={() => setCategory(item)}>{item}</button>)}</div><span className="catalog-count">{String(visibleProducts.length).padStart(2, "0")} PRODUCTOS</span></div>
        <div className="product-grid">{visibleProducts.map((product) => <ProductCard key={product.slug} product={product} index={products.indexOf(product)} />)}</div>
        <div className="catalog-bottom"><span>¿No sabes cuál elegir?</span><a className="text-link" href="#contacto">Conversa con un asesor <Arrow /></a></div>
      </section>

      <section className="method-section" id="metodo"><div className="method-photo"><Image src="/img/obra/trabajador.webp" alt="Aplicación de materiales en una obra" fill sizes="(max-width: 760px) 100vw, 48vw" /><span className="photo-tag">EL DETALLE HACE LA DIFERENCIA · 01/03</span><div className="photo-cross">+</div></div><div className="method-content"><div className="eyebrow light"><span /> CONOCIMIENTO QUE SE APLICA</div><h2>Un buen resultado<br />empieza con<br /><em>hacerlo bien.</em></h2><p>Prepara la superficie, mezcla con cuidado y aplica con la técnica adecuada. Te acompañamos paso a paso para que cada producto dé lo mejor de sí.</p><div className="method-steps"><div><span>01</span><b>Prepara</b><small>Revisa la superficie y las indicaciones del producto.</small></div><div><span>02</span><b>Mezcla</b><small>Respeta las proporciones indicadas en su empaque.</small></div><div><span>03</span><b>Aplica</b><small>Sigue las recomendaciones de uso y seguridad.</small></div></div><a className="button button-outline" href="#contacto">Encuentra tu guía <Arrow /></a></div></section>

      <section className="calculator-section section-pad" id="calculadora"><div className="calc-intro"><div className="eyebrow"><span /> PLANIFICA CON CONFIANZA</div><h2>Tu proyecto,<br /><em>mejor calculado.</em></h2><p>Selecciona un producto y su presentación para estimar cuántas unidades necesitas.</p><span className="calc-note">Estimación orientativa basada en los rendimientos publicados en el catálogo. El resultado real varía según superficie, espesor y método de aplicación.</span></div><div className="calculator"><div className="calc-top"><span>CALCULADORA DE RENDIMIENTO</span><span className="calc-icon">↗</span></div><label htmlFor="calc-product">Producto</label><select className="calc-select" id="calc-product" value={calculatorProduct} onChange={(event) => { setCalculatorProduct(event.target.value); setCalculatorOption(0); }}><option value="">Selecciona un producto</option>{products.map((product) => <option key={product.slug} value={product.slug}>{product.name}</option>)}</select><label className="area-label" htmlFor="area-number">Área a trabajar <span>m²</span></label><div className="range-value"><input id="area-number" aria-label="Área en metros cuadrados" type="number" min="1" max="100000" value={area} onChange={(event) => setArea(Math.max(1, Number(event.target.value) || 1))} /><small> m²</small></div><input aria-label="Ajustar área" id="area" type="range" min="1" max="500" value={Math.min(area, 500)} onChange={(event) => setArea(Number(event.target.value))} /><div className="range-ends"><span>1 m²</span><span>500 m² (ajustable arriba)</span></div>{activeCoverage ? <><label className="coverage-label" htmlFor="presentation">Presentación <span>Rendimiento: {activeCoverage.area} m²/unidad</span></label><select className="calc-select" id="presentation" value={calculatorOption} onChange={(event) => setCalculatorOption(Number(event.target.value))}>{activeCalculatorProduct.coverage.map((option, index) => <option key={option.presentation} value={index}>{option.presentation}</option>)}</select><div className="calc-result"><div><small>UNIDADES ESTIMADAS</small><strong>{units ?? "—"}</strong></div><span>{activeCoverage.note}<br />Redondeado a unidades completas.</span></div><a href={`/productos/${activeCalculatorProduct.slug}`} className="calc-cta">Ver ficha del producto <Arrow /></a></> : <div className="calc-carateo"><p>El rendimiento de Carateo cambia según el tamaño de la pieza y el ancho de la junta.</p><a href="/productos/carateo-koratex" className="calc-cta">Consulta la tabla de rendimiento <Arrow /></a></div>}</div></section>

      <section className="about-section" id="nosotros"><div className="about-top"><span className="eyebrow light"><span /> KORATEX · VENEZUELA</span><span className="about-index">DESDE LA MEZCLA HASTA EL ACABADO</span></div><div className="about-main"><h2>Construir es<br />creer en lo que<br /><em>viene después.</em></h2><div className="about-description"><span className="about-star">✳</span><p>Somos una empresa venezolana dedicada a crear soluciones para la construcción. Acompañamos a quienes levantan, renuevan y transforman espacios con materiales confiables y respaldo técnico.</p><a className="text-link light-link" href="#contacto">Conoce cómo podemos ayudarte <Arrow /></a></div></div><div className="about-bottom"><span>CALIDAD EN CADA MEZCLA</span><span>RESPALDO TÉCNICO</span><span>ORGULLO VENEZOLANO</span></div></section>

      <section className="contact-section section-pad" id="contacto"><div className="contact-copy"><div className="eyebrow"><span /> HABLEMOS DE TU PROYECTO</div><h2>¿Construimos<br /><em>algo juntos?</em></h2><p>Déjanos tus datos y cuéntanos qué necesitas. Nuestro equipo comercial podrá orientarte sobre productos y disponibilidad.</p><div className="contact-aside"><span>01 / ASESORÍA COMERCIAL</span><span>02 / CONSULTA DE PRODUCTOS</span><span>03 / ATENCIÓN A DISTRIBUIDORES</span></div></div><form className="lead-form" onSubmit={submitLead}><div className="form-title"><span>CUÉNTANOS UN POCO</span><span>✳</span></div><label className="honeypot" aria-hidden="true">Deja este campo vacío<input name="website" tabIndex={-1} autoComplete="off" /></label><label>Nombre y apellido<input name="name" autoComplete="name" required placeholder="Tu nombre" /></label><div className="form-row"><label>Correo electrónico<input name="email" type="email" autoComplete="email" required placeholder="tunombre@correo.com" /></label><label>Teléfono<input name="phone" type="tel" autoComplete="tel" required placeholder="+58 412 000 0000" /></label></div><label>¿Cómo podemos ayudarte?<select name="interest" defaultValue=""><option value="" disabled>Selecciona una opción</option><option>Información de productos</option><option>Asesoría técnica</option><option>Quiero distribuir KORATEX</option><option>Otro proyecto</option></select></label><label>Cuéntanos más<textarea name="message" rows={3} placeholder="Producto, tipo de obra o consulta" /></label><label className="consent"><input type="checkbox" name="privacyConsent" required value="yes" /><span>He leído y acepto el tratamiento de mis datos para atender esta solicitud, según la <a href="/privacidad">Política de privacidad</a>.</span></label><label className="consent"><input type="checkbox" name="marketingConsent" value="yes" /><span>Quiero recibir novedades, recomendaciones y comunicaciones comerciales de KORATEX. Puedo retirar mi consentimiento cuando quiera.</span></label><button className="button button-dark" type="submit" disabled={formState === "sending"}>{formState === "sending" ? "Enviando…" : "Enviar mi solicitud"}<Arrow /></button><p className={`form-feedback ${formState}`} aria-live="polite">{formState === "sent" ? "¡Gracias! Recibimos tu solicitud." : formState === "demo" ? "Formulario de demostración: activa el almacenamiento de prospectos antes de publicar." : formState === "error" ? "No pudimos enviar el formulario. Intenta de nuevo en unos minutos o escríbenos por WhatsApp." : "Tus datos se usarán para atender esta solicitud."}</p></form></section>

      <footer className="footer"><div className="footer-main"><a href="#inicio" className="brand footer-brand"><span className="brand-symbol">K<span className="brand-spark">✳</span></span><span className="brand-word">KORATEX<small>MORTERO SECO</small></span></a><p>Materiales que dan forma<br />a lo que imaginas.</p><a className="footer-top" href="#inicio">VOLVER ARRIBA ↑</a></div><div className="footer-bottom"><span>© 2027 KORATEX MORTERO SECO, C.A.</span><span>HECHO EN VENEZUELA <i>✳</i></span><div><a href="/privacidad">Privacidad</a><a href="/terminos">Términos</a></div></div></footer>

      <aside className="social-float" aria-label="Redes sociales y contacto"><a className="whatsapp" href="https://wa.me/584143306733" target="_blank" rel="noreferrer" aria-label="Escribir a KORATEX por WhatsApp" title="WhatsApp KORATEX"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.52 3.48A11.82 11.82 0 0 0 12.1 0C5.55 0 .22 5.32.22 11.87c0 2.09.55 4.13 1.6 5.92L.12 24l6.36-1.67a11.9 11.9 0 0 0 5.61 1.43h.01c6.54 0 11.87-5.33 11.87-11.88 0-3.17-1.23-6.15-3.45-8.4ZM12.1 21.73a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.77.99 1.01-3.67-.24-.38a9.83 9.83 0 0 1-1.51-5.21c0-5.46 4.45-9.9 9.92-9.9a9.85 9.85 0 0 1 7.02 2.91 9.85 9.85 0 0 1 2.9 7.02c0 5.46-4.45 9.9-9.94 9.9Zm5.44-7.42c-.3-.15-1.77-.87-2.04-.97-.28-.1-.48-.15-.68.15-.2.3-.78.97-.96 1.17-.18.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.47-.88-.78-1.48-1.75-1.66-2.05-.18-.3-.02-.46.13-.61.14-.13.3-.35.45-.53.15-.18.2-.3.3-.5.1-.2.05-.38-.02-.53-.08-.15-.68-1.63-.93-2.23-.25-.58-.5-.5-.68-.51l-.58-.01c-.2 0-.53.08-.8.38-.28.3-1.06 1.03-1.06 2.5 0 1.48 1.08 2.91 1.23 3.11.15.2 2.13 3.26 5.16 4.57.72.31 1.28.5 1.72.64.72.23 1.38.2 1.9.12.58-.09 1.77-.73 2.02-1.43.25-.7.25-1.3.18-1.43-.08-.12-.28-.2-.58-.35Z" /></svg></a><a className="instagram" href="https://www.instagram.com/koratexve/" target="_blank" rel="noreferrer" aria-label="Visitar Instagram de KORATEX" title="Instagram @koratexve"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7.8 2h8.4A5.8 5.8 0 0 1 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8A5.8 5.8 0 0 1 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2Zm0 2A3.8 3.8 0 0 0 4 7.8v8.4A3.8 3.8 0 0 0 7.8 20h8.4a3.8 3.8 0 0 0 3.8-3.8V7.8A3.8 3.8 0 0 0 16.2 4H7.8Zm4.2 3a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6Zm5.2-3.5a1.2 1.2 0 1 1 0 2.4 1.2 1.2 0 0 1 0-2.4Z" /></svg></a></aside>

    </main>
    </>
  );
}
