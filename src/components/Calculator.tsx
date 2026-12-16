"use client";

import { useState } from "react";
import Link from "next/link";
import type { QuoteSelection } from "./PurchaseTools";
import { products } from "@/data/products";

const carateoTable = [
  { size: "10 × 10 cm", values: [480, 720, 1200, 1440, 1920, 2400, 2880] },
  { size: "10 × 20 cm", values: [360, 540, 900, 1080, 1440, 1800, 2160] },
  { size: "15 × 15 cm", values: [320, 480, 800, 960, 1280, 1600, 1920] },
  { size: "15 × 20 cm", values: [280, 420, 700, 840, 1120, 1400, 1680] },
  { size: "15 × 30 cm", values: [240, 360, 600, 720, 960, 1200, 1440] },
  { size: "20 × 20 cm", values: [220, 330, 550, 660, 880, 1100, 1320] },
  { size: "20 × 30 cm", values: [200, 300, 500, 600, 800, 1000, 1200] },
  { size: "20 × 40 cm", values: [180, 270, 450, 540, 720, 900, 1080] },
  { size: "25 × 25 cm", values: [200, 300, 500, 600, 800, 1000, 1200] },
  { size: "30 × 30 cm", values: [160, 240, 400, 480, 640, 800, 960] },
  { size: "30 × 40 cm", values: [140, 210, 350, 420, 560, 700, 840] },
  { size: "40 × 40 cm", values: [120, 180, 300, 360, 480, 600, 720] },
  { size: "50 × 50 cm", values: [100, 150, 250, 300, 400, 500, 600] },
  { size: "60 × 60 cm", values: [80, 120, 200, 240, 320, 400, 480] },
];
const jointWidths = [2, 3, 5, 6, 8, 10, 12];

export function Calculator({ initialSlug, onQuote }: { initialSlug: string; onQuote: (quote: QuoteSelection) => void }) {
  const [area, setArea] = useState("20");
  const [slug, setSlug] = useState(initialSlug);
  const [presentation, setPresentation] = useState(0);
  const [tile, setTile] = useState(9);
  const [joint, setJoint] = useState(1);
  const product = products.find(p => p.slug === slug) ?? products[0];
  const isGrout = product.slug === "carateo-koratex";
  const coverage = product.coverage[presentation];
  const consumption = carateoTable[tile].values[joint];
  const meters = Number(area);
  const valid = Number.isFinite(meters) && meters >= 1 && meters <= 500;
  const units = valid ? Math.ceil(isGrout ? meters * consumption / 2000 : meters / coverage.area) : null;
  const pack = isGrout ? "Bolsa de 2 kg" : coverage.presentation;
  return <section className="calculator wrap" id="calculadora" aria-labelledby="calc-title">
    <div className="calc-intro"><p className="family">Calculadora de rendimiento</p><h2 id="calc-title">¿Cuánto material necesitas?</h2><p>Elige una presentación e introduce los metros cuadrados de la superficie.</p></div>
    <div className="calc-sheet"><div className="fields"><label>Producto<select id="calc-product" value={slug} onChange={e => {setSlug(e.target.value); setPresentation(0);}}>{products.map(p => <option key={p.slug} value={p.slug}>{p.name}</option>)}</select></label>
      <label>Área de la superficie (m²)<input id="area" type="number" min="1" max="500" step="any" inputMode="decimal" value={area} aria-invalid={!valid} aria-describedby="estimate" onChange={e => setArea(e.target.value)} /></label>
      <div id="spec-input">{isGrout ? <><label>Formato de la pieza<select id="tile" value={tile} onChange={e => setTile(Number(e.target.value))}>{carateoTable.map((row,i) => <option key={row.size} value={i}>{row.size}</option>)}</select></label><label>Ancho de junta<select id="joint" value={joint} onChange={e => setJoint(Number(e.target.value))}>{jointWidths.map((w,i) => <option key={w} value={i}>{w} mm</option>)}</select></label></> : <label>Presentación<select id="presentation" value={presentation} onChange={e => setPresentation(Number(e.target.value))}>{product.coverage.map((c,i) => <option key={c.presentation} value={i}>{c.presentation}</option>)}</select></label>}</div></div>
      <div className="calc-total" aria-live="polite"><div><strong id="total">{units ?? "—"}</strong><span>{valid ? (units===1 ? "unidad estimada" : "unidades estimadas") : ""}</span></div><p id="estimate">{valid ? `${isGrout ? `${consumption} g/m² · bolsa de 2 kg.` : coverage.note} El consumo puede variar según el soporte y la aplicación.` : "Introduce un área entre 1 y 500 m²."}</p></div>
      <div className="actions">{units !== null && <a className="textlink" id="quote-result" href="#contacto" onClick={() => onQuote({slug, units, presentation:pack})}>Cotizar esta cantidad <span aria-hidden="true">→</span></a>}<Link className="secondary" href={`/productos/${slug}`}>Ver ficha</Link></div>
    </div>
  </section>;
}
