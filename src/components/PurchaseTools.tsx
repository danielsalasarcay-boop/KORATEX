"use client";

import { Suspense, useState, type ReactNode } from "react";
import { useSearchParams } from "next/navigation";
import { getProduct, products } from "@/data/products";
import { Calculator } from "./Calculator";
import { QuoteForm } from "./QuoteForm";
import { LeadForm } from "./LeadForm";

export type QuoteSelection = { slug: string; units: number; presentation: string };
type ToolsProps = { acceptsLeads: boolean; children: ReactNode };
const defaultSlug = products[0].slug;

function Tools({ acceptsLeads, children, calcSlug = defaultSlug, quoteSlug = defaultSlug }: ToolsProps & {calcSlug?: string; quoteSlug?: string}) {
  const [requested, setRequested] = useState<QuoteSelection>({slug:quoteSlug,units:1,presentation:""});
  const [revision, setRevision] = useState(0);
  function selectQuote(quote: QuoteSelection) { setRequested(quote); setRevision(n => n+1); }
  return <><Calculator initialSlug={calcSlug} onQuote={selectQuote} />{children}
    <section id="contacto" className="contact wrap" aria-labelledby="quote-title"><div><p className="family">Contacto comercial</p><h2 id="quote-title">Solicita una cotización</h2><p>Consulta productos, cantidades y disponibilidad con el equipo de KORATEX.</p><div className="contact-links"><a href="tel:+584143306733">+58 414 330 6733</a><a href="https://www.instagram.com/koratexve/" target="_blank" rel="noreferrer">@koratexve ↗</a></div></div><div><QuoteForm key={revision} initial={requested} />{acceptsLeads && <details className="lead-details"><summary>Prefiero que me contacten</summary><LeadForm /></details>}</div></section>
  </>;
}
function RoutedTools(props: ToolsProps) {
  const params = useSearchParams();
  const calc = getProduct(params.get("calcular") ?? "")?.slug ?? defaultSlug;
  const quote = getProduct(params.get("cotizar") ?? "")?.slug ?? defaultSlug;
  return <Tools {...props} key={`${calc}/${quote}`} calcSlug={calc} quoteSlug={quote} />;
}
export function PurchaseTools(props: ToolsProps) {
  return <Suspense fallback={<Tools {...props} />}><RoutedTools {...props} /></Suspense>;
}
