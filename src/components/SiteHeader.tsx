"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { KoratexSymbol } from "./brand/KoratexSymbol";
import { navLinks, site, whatsappLink } from "@/data/site";

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const navRef = useRef<HTMLElement>(null);
  const pill = useRef<HTMLSpanElement>(null);

  // hide on scroll down, show on scroll up
  useEffect(() => {
    let last = window.scrollY;
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const y = window.scrollY;
        setScrolled(y > 24);
        setHidden(y > 320 && y > last + 4);
        if (y < last - 4) setHidden(false);
        last = y;
        ticking = false;
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // active section tracking
  useEffect(() => {
    const sections = navLinks.map(l => document.getElementById(l.id)).filter((s): s is HTMLElement => Boolean(s));
    if (!sections.length) return;
    const io = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) setActive(e.target.id); });
    }, { rootMargin: "-45% 0px -50% 0px" });
    sections.forEach(s => io.observe(s));
    return () => io.disconnect();
  }, []);

  // sliding capsule indicator follows the hovered or active link
  useEffect(() => {
    const nav = navRef.current, indicator = pill.current;
    if (!nav || !indicator) return;
    const moveTo = (el: HTMLElement | null) => {
      if (!el) { indicator.style.opacity = "0"; return; }
      indicator.style.opacity = "1";
      indicator.style.width = `${el.offsetWidth}px`;
      indicator.style.transform = `translateX(${el.offsetLeft}px)`;
    };
    const current = () => nav.querySelector<HTMLElement>(`a[data-id="${active}"]`);
    moveTo(current());
    const over = (e: Event) => { const a = (e.target as HTMLElement).closest("a"); if (a) moveTo(a as HTMLElement); };
    const leave = () => moveTo(current());
    nav.addEventListener("pointerover", over);
    nav.addEventListener("focusin", over);
    nav.addEventListener("pointerleave", leave);
    nav.addEventListener("focusout", leave);
    window.addEventListener("resize", leave);
    return () => {
      nav.removeEventListener("pointerover", over); nav.removeEventListener("focusin", over);
      nav.removeEventListener("pointerleave", leave); nav.removeEventListener("focusout", leave);
      window.removeEventListener("resize", leave);
    };
  }, [active]);

  useEffect(() => {
    document.documentElement.classList.toggle("menu-open", open);
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") { setOpen(false); toggle.current?.focus(); } };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <header className={`mast${hidden && !open ? " is-hidden" : ""}${scrolled ? " is-scrolled" : ""}${open ? " is-open" : ""}`}>
        <Link href="/" className="capsule mast-brand" aria-label="KORATEX, inicio" onClick={() => setOpen(false)}>
          <KoratexSymbol className="mast-symbol" decorative idPrefix="mast" />
          <Image className="mast-word" src="/brand/koratex-wordmark.png" alt="" width={1036} height={255} sizes="120px" />
        </Link>

        <nav ref={navRef} className="capsule mast-nav" aria-label="Navegación principal">
          <span ref={pill} className="mast-pill" aria-hidden="true" />
          {navLinks.map(l => (
            <Link key={l.id} href={l.href} data-id={l.id} aria-current={active === l.id ? "true" : undefined}>{l.label}</Link>
          ))}
        </nav>

        <div className="mast-actions">
          <a className="capsule mast-wa" href={whatsappLink("Hola, KORATEX. Quisiera información sobre sus productos.")} target="_blank" rel="noreferrer" aria-label="Escribir por WhatsApp">
            <WhatsAppIcon />
          </a>
          <Link className="btn btn-red mast-cta" href="/#contacto" data-magnetic>
            <span className="btn-label">Cotizar</span><span className="btn-icon" aria-hidden="true"><Arrow /></span>
          </Link>
          <button ref={toggle} type="button" className="capsule mast-menu" aria-controls="menu-panel" aria-expanded={open} aria-label={open ? "Cerrar menú" : "Abrir menú"} onClick={() => setOpen(v => !v)}>
            <span className="burger" aria-hidden="true"><i /><i /></span>
            <span className="mast-menu-label">{open ? "Cerrar" : "Menú"}</span>
          </button>
        </div>
      </header>

      <div id="menu-panel" className={`menu-panel${open ? " is-open" : ""}`} aria-hidden={!open} inert={!open}>
        <nav aria-label="Menú móvil" className="menu-links">
          {[...navLinks, { href: "/#contacto", id: "contacto", label: "Contacto" }].map((l, i) => (
            <Link key={l.id} href={l.href} style={{ transitionDelay: open ? `${120 + i * 60}ms` : "0ms" }} onClick={() => setOpen(false)}>
              <small>0{i + 1}</small>{l.label}
            </Link>
          ))}
        </nav>
        <div className="menu-foot">
          <a className="btn btn-red" href={whatsappLink("Hola, KORATEX. Quisiera cotizar productos.")} target="_blank" rel="noreferrer"><span className="btn-label">Cotizar por WhatsApp</span><span className="btn-icon" aria-hidden="true"><Arrow /></span></a>
          <p><a href={site.phoneHref}>{site.phoneDisplay}</a><a href={site.instagram} target="_blank" rel="noreferrer">{site.instagramHandle}</a></p>
        </div>
      </div>
    </>
  );
}

export function Arrow() {
  return <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>;
}

export function WhatsAppIcon({ size = 20 }: { size?: number }) {
  return <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" aria-hidden="true"><path d="M17.5 14.4c-.3-.1-1.7-.8-2-.9-.3-.1-.5-.1-.7.1-.2.3-.8.9-.9 1.1-.2.2-.3.2-.6.1-.3-.1-1.2-.5-2.3-1.4-.9-.8-1.4-1.7-1.6-2-.2-.3 0-.5.1-.6l.4-.5c.1-.2.2-.3.3-.5.1-.2 0-.4 0-.5l-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.4s1 2.8 1.2 3c.1.2 2 3.1 4.9 4.3.7.3 1.2.5 1.6.6.7.2 1.3.2 1.8.1.6-.1 1.7-.7 1.9-1.4.2-.7.2-1.3.2-1.4-.1-.1-.3-.2-.6-.3zM12 21.8c-1.8 0-3.5-.5-5-1.4l-.4-.2-3.7 1 1-3.6-.2-.4c-1-1.6-1.5-3.4-1.5-5.2C2.2 6.6 6.6 2.2 12 2.2c2.6 0 5.1 1 6.9 2.9 1.8 1.8 2.9 4.3 2.9 6.9 0 5.4-4.4 9.8-9.8 9.8zm8.4-18.2C18.2 1.3 15.2 0 12 0 5.4 0 .1 5.3.1 11.9c0 2.1.6 4.2 1.6 6L0 24l6.3-1.6c1.8 1 3.8 1.5 5.7 1.5 6.6 0 11.9-5.3 11.9-11.9 0-3.2-1.2-6.2-3.5-8.4z" /></svg>;
}
