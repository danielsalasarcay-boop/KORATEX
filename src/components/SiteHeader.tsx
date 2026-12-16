"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  return (
    <header className="mast" id="inicio" onKeyDown={(event) => {
      if (open && event.key === "Escape") { setOpen(false); toggle.current?.focus(); }
    }}>
      <Link href="/" className="brand" aria-label="KORATEX, inicio" onClick={() => setOpen(false)}>
        <Image src="/koratex-logo.webp" width={80} height={76} alt="KORATEX Mortero Seco" />
      </Link>
      <button ref={toggle} className="menu" aria-controls="nav" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? "Cerrar" : "Menú"}<span aria-hidden="true">{open ? "×" : "☰"}</span></button>
      <nav id="nav" className={open ? "opened" : undefined} aria-label="Navegación principal" onClick={() => setOpen(false)}>
        <Link href="/#productos">Productos</Link><Link href="/#calculadora">Calculadora</Link><Link href="/#nosotros">Nosotros</Link><Link className="nav-contact" href="/#contacto">Contacto comercial <span aria-hidden="true">↗</span></Link>
      </nav>
    </header>
  );
}
