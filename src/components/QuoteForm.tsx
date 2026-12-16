"use client";

import { useState, type FormEvent } from "react";
import { getProduct, products } from "@/data/products";
import type { QuoteSelection } from "./PurchaseTools";

export function QuoteForm({ initial }: { initial: QuoteSelection }) {
  const [slug, setSlug] = useState(initial.slug);
  const [presentation, setPresentation] = useState(initial.presentation);
  const [draft, setDraft] = useState("");
  function prepare(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const values = new FormData(event.currentTarget);
    const units = String(values.get("units"));
    const note = String(values.get("message") ?? "").trim();
    const lines = [`Hola, KORATEX. Quisiera cotizar ${getProduct(slug)?.name}.`, `Cantidad: ${units} ${units === "1" ? "unidad" : "unidades"}.`];
    if (presentation) lines.push(`Presentación: ${presentation}.`);
    if (note) lines.push(note);
    setDraft(lines.join("\n"));
  }
  return <form id="quote-form" onSubmit={prepare} onChange={() => setDraft("")}>
    <label>Producto<select id="quote-product" value={slug} onChange={e => {setSlug(e.target.value);setPresentation("");}}>{products.map(p => <option key={p.slug} value={p.slug}>{p.name}</option>)}</select></label>
    <label>Cantidad de unidades<input name="units" id="quantity" type="number" min="1" max="999999" defaultValue={initial.units} required /></label>
    {presentation && <p className="wide">Presentación seleccionada · {presentation}</p>}
    <label className="wide">Tu consulta <span>(opcional)</span><textarea name="message" maxLength={600} rows={2} /></label>
    <button className="button wide" type="submit">Preparar consulta <span aria-hidden="true">→</span></button>
    <div aria-live="polite" className="wide">{draft && <div className="handoff"><p>{draft}</p><a className="textlink" href={`https://wa.me/584143306733?text=${encodeURIComponent(draft)}`} target="_blank" rel="noreferrer">Continuar en WhatsApp ↗</a></div>}</div>
  </form>;
}
