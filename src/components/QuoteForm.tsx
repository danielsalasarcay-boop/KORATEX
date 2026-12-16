"use client";

import { useState } from "react";
import { getProduct, products } from "@/data/products";
import { whatsappLink } from "@/data/site";
import type { QuoteSelection } from "./PurchaseTools";
import { WhatsAppIcon } from "./SiteHeader";

const profiles = ["Ferretería / distribuidor", "Constructor / contratista", "Maestro de obra", "Uso particular"];

// Builds the WhatsApp message live: the person reviews it and opens WhatsApp with one tap.
export function QuoteForm({ initial }: { initial: QuoteSelection }) {
  const [slug, setSlug] = useState(initial.slug);
  const [presentation, setPresentation] = useState(initial.presentation);
  const [units, setUnits] = useState(String(initial.units || 1));
  const [name, setName] = useState("");
  const [profile, setProfile] = useState("");
  const [city, setCity] = useState("");
  const [note, setNote] = useState("");
  const product = getProduct(slug) ?? products[0];
  const qty = Math.max(1, Math.min(999999, Math.floor(Number(units.replace(/\D/g, "")) || 0)));
  const validQty = /^\d{1,6}$/.test(units) && Number(units) >= 1;
  const options = product.coverage.length ? product.coverage.map(c => c.presentation) : [product.presentation.split(".")[0]];

  const lines = [
    `Hola, KORATEX.${name.trim() ? ` Soy ${name.trim()}.` : ""}`,
    `Quisiera cotizar: ${product.name}.`,
    `Cantidad: ${qty} ${qty === 1 ? "unidad" : "unidades"}${presentation ? ` · ${presentation}` : ""}.`,
  ];
  if (profile) lines.push(`Perfil: ${profile}.`);
  if (city.trim()) lines.push(`Ciudad: ${city.trim()}.`);
  if (note.trim()) lines.push(note.trim());
  const message = lines.join("\n");

  return (
    <form className="qform" onSubmit={e => { e.preventDefault(); if (validQty) window.open(whatsappLink(message), "_blank", "noopener"); }}>
      <p className="qform-title">Solicita tu cotización</p>
      <label className="wide">Producto
        <select value={slug} onChange={e => { setSlug(e.target.value); setPresentation(""); }}>
          {products.map(p => <option key={p.slug} value={p.slug}>{p.name}</option>)}
        </select>
      </label>
      <label>Presentación
        <select value={presentation} onChange={e => setPresentation(e.target.value)}>
          <option value="">Cualquiera</option>
          {options.map(o => <option key={o} value={o}>{o}</option>)}
        </select>
      </label>
      <label>Cantidad
        <input type="text" inputMode="numeric" value={units} onChange={e => setUnits(e.target.value.replace(/\D/g, "").slice(0, 6))} aria-invalid={!validQty} required />
      </label>
      <label><span className="lbl">Nombre <em>(opcional)</em></span><input value={name} onChange={e => setName(e.target.value.slice(0, 80))} autoComplete="name" /></label>
      <label><span className="lbl">Ciudad <em>(opcional)</em></span><input value={city} onChange={e => setCity(e.target.value.slice(0, 60))} autoComplete="address-level2" /></label>
      <div className="wide qform-chips" role="group" aria-label="Perfil">
        {profiles.map(p => <button key={p} type="button" aria-pressed={profile === p} onClick={() => setProfile(profile === p ? "" : p)}>{p}</button>)}
      </div>
      <label className="wide"><span className="lbl">Comentario <em>(opcional)</em></span><textarea rows={2} maxLength={600} value={note} onChange={e => setNote(e.target.value)} /></label>
      <div className="wide qform-preview" aria-live="polite"><small>Vista previa del mensaje</small><p>{message}</p></div>
      <a className={`btn btn-red wide${validQty ? "" : " is-disabled"}`} href={validQty ? whatsappLink(message) : undefined} aria-disabled={!validQty} target="_blank" rel="noreferrer" data-magnetic>
        <span className="btn-icon btn-icon-lead" aria-hidden="true"><WhatsAppIcon size={18} /></span><span className="btn-label">Enviar por WhatsApp</span>
      </a>
      {!validQty && <p className="wide qform-error" role="alert">Indica una cantidad de al menos 1 unidad.</p>}
    </form>
  );
}
