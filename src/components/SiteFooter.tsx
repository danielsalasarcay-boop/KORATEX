import Link from "next/link";
import Image from "next/image";
import { KoratexSymbol } from "./brand/KoratexSymbol";
import { WhatsAppIcon } from "./SiteHeader";
import { navLinks, site } from "@/data/site";

export function SiteFooter() {
  return (
    <footer className="footer" id="pie">
      <div className="footer-cta wrap">
        <p className="eyebrow"><i />¿Tienes una obra en mente?</p>
        <Link href="/#contacto" className="footer-big" data-magnetic>
          <span>Hablemos</span><span className="footer-big-arrow" aria-hidden="true">↗</span>
        </Link>
      </div>

      <div className="footer-center">
        <Link href="/" className="footer-logo" aria-label="KORATEX, volver al inicio">
          <KoratexSymbol className="footer-symbol" decorative idPrefix="foot" />
          <Image src="/brand/koratex-wordmark.png" alt="" width={1036} height={255} sizes="(max-width: 640px) 70vw, 340px" className="footer-word" />
        </Link>
        <p className="footer-tag">Tecnología para construir</p>
        <span className="footer-rule" aria-hidden="true" />
        <nav className="footer-nav" aria-label="Secciones">
          {navLinks.map(l => <Link key={l.id} href={l.href}>{l.label}</Link>)}
          <Link href="/#contacto">Contacto</Link>
          <a href="/docs/catalogo-koratex.pdf" target="_blank" rel="noreferrer">Catálogo PDF</a>
        </nav>
        <div className="footer-social">
          <a href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noreferrer" aria-label="WhatsApp de KORATEX"><WhatsAppIcon size={20} /></a>
          <a href={site.instagram} target="_blank" rel="noreferrer" aria-label="Instagram de KORATEX">
            <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="1" fill="currentColor" /></svg>
          </a>
          <a href={site.phoneHref} aria-label={`Llamar al ${site.phoneDisplay}`}>
            <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" /></svg>
          </a>
        </div>
        <p className="footer-phone">{site.phoneDisplay} · {site.instagramHandle}</p>
      </div>

      <div className="footer-fine">
        <span>© {2026} {site.legalName} · RIF {site.rif} · Hecho en Venezuela</span>
        <span className="footer-legal"><Link href="/privacidad">Privacidad</Link><Link href="/terminos">Términos</Link><a href="#top">Volver arriba ↑</a></span>
      </div>
    </footer>
  );
}
