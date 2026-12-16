import Link from "next/link";
import Image from "next/image";

export function SiteFooter() {
  return <footer className="site-footer" id="pie">
    <div className="footer-columns">
      <div className="footer-identity"><Link href="/" aria-label="KORATEX, inicio"><Image src="/koratex-marca.webp" width={375} height={94} alt="KORATEX" /></Link><p>Mortero Seco, C.A.<br />Hecho en Venezuela</p></div>
      <nav aria-label="Productos y herramientas"><h2>Productos</h2><Link href="/#productos">Ver catálogo</Link><Link href="/#sistema">Explorar capas en 3D</Link><Link href="/#calculadora">Calcular rendimiento</Link><a href="/docs/catalogo-koratex.pdf" download>Descargar catálogo PDF ↓</a></nav>
      <nav aria-label="Contacto y redes"><h2>Contacto comercial</h2><Link href="/#contacto">Solicitar cotización</Link><a href="https://wa.me/584143306733" target="_blank" rel="noreferrer">WhatsApp · +58 414 330 6733 ↗</a><a href="https://www.instagram.com/koratexve/" target="_blank" rel="noreferrer">Instagram · @koratexve ↗</a></nav>
    </div>
    <div className="fine"><span>KORATEX Mortero Seco, C.A.</span><Link href="/privacidad">Privacidad</Link><Link href="/terminos">Términos</Link><a href="#inicio">Volver arriba ↑</a></div>
  </footer>;
}
