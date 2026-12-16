"use client";

import { useEffect, useState, type ReactNode } from "react";
import { getProduct, products } from "@/data/products";
import { site } from "@/data/site";
import { Calculator } from "./Calculator";
import { QuoteForm } from "./QuoteForm";
import { LeadForm } from "./LeadForm";
import { WhatsAppIcon } from "./SiteHeader";

export type QuoteSelection = { slug: string; units: number; presentation: string };
type ToolsProps = { acceptsLeads: boolean; children: ReactNode };
const defaultSlug = products[0].slug;

export function PurchaseTools({ acceptsLeads, children }: ToolsProps) {
  const [calcSlug, setCalcSlug] = useState(defaultSlug);
  const [requested, setRequested] = useState<QuoteSelection>({ slug: defaultSlug, units: 1, presentation: "" });
  const [revision, setRevision] = useState(0);

  // ?calcular=slug and ?cotizar=slug come from product pages; read them once on the client.
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const calc = getProduct(params.get("calcular") ?? "")?.slug;
    const quote = getProduct(params.get("cotizar") ?? "")?.slug;
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (calc) setCalcSlug(calc);
    if (quote) { setRequested({ slug: quote, units: 1, presentation: "" }); setRevision(n => n + 1); }
  }, []);

  function selectQuote(quote: QuoteSelection) { setRequested(quote); setRevision(n => n + 1); }

  return (
    <>
      <Calculator key={calcSlug} initialSlug={calcSlug} onQuote={selectQuote} />
      {children}
      <section id="contacto" className="contact" aria-labelledby="quote-title">
        <div className="wrap contact-grid">
          <div className="contact-copy">
            <p className="eyebrow eyebrow-light"><i />Contacto comercial</p>
            <h2 id="quote-title" className="display">Construyamos <em>juntos.</em></h2>
            <p>Ferreterías, distribuidores, constructores y maestros de obra: cuéntanos qué necesitas y el equipo comercial de KORATEX te responde por WhatsApp.</p>
            <ul className="contact-channels">
              <li><a className="chan" href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noreferrer"><span className="chan-ico"><WhatsAppIcon size={20} /></span><span><small>WhatsApp</small>{site.phoneDisplay}</span></a></li>
              <li><a className="chan" href={site.phoneHref}><span className="chan-ico"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" /></svg></span><span><small>Teléfono</small>{site.phoneDisplay}</span></a></li>
              <li><a className="chan" href={site.instagram} target="_blank" rel="noreferrer"><span className="chan-ico"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="1" fill="currentColor" /></svg></span><span><small>Instagram</small>{site.instagramHandle}</span></a></li>
            </ul>
          </div>
          <div className="contact-card">
            <QuoteForm key={revision} initial={requested} />
            {acceptsLeads && <details className="lead-details"><summary>Prefiero que me contacten por correo o teléfono</summary><LeadForm /></details>}
          </div>
        </div>
      </section>
    </>
  );
}
