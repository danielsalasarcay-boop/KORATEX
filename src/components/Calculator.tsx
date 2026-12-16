"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import type { QuoteSelection } from "./PurchaseTools";
import { products } from "@/data/products";
import { whatsappLink } from "@/data/site";
import { Arrow, WhatsAppIcon } from "./SiteHeader";

// Consumption table for Carateo KORATEX (g/m²) by tile size and joint width, from the catalogue.
export const carateoTable = [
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
export const jointWidths = [2, 3, 5, 6, 8, 10, 12];

const MIN_AREA = 0.1, MAX_AREA = 100000, SLIDER_MAX = 500;
const nf = new Intl.NumberFormat("es-VE", { maximumFractionDigits: 2 });
const packageNames: Record<string, [string, string]> = {
  Saco: ["saco", "sacos"], Bolsa: ["bolsa", "bolsas"], Galón: ["galón", "galones"], Cuñete: ["cuñete", "cuñetes"],
};

/** Parses "12", "12,5", "12.5", " 1.250,5 " → number, or NaN. */
export function parseNumber(raw: string): number {
  let s = raw.trim().replace(/\s/g, "").replace(/m²|m2/gi, "");
  if (!s) return NaN;
  if (s.includes(",") && s.includes(".")) s = s.lastIndexOf(",") > s.lastIndexOf(".") ? s.replace(/\./g, "").replace(",", ".") : s.replace(/,/g, "");
  else s = s.replace(",", ".");
  if (!/^\d*\.?\d+$|^\d+\.$/.test(s)) return NaN;
  return Number(s);
}

/** Whole packs needed, tolerant to floating point noise (e.g. 4.5 m² / 4.5 → exactly 1). */
export function packsFor(area: number, perPack: number) {
  const raw = area / perPack;
  const rounded = Math.round(raw);
  return Math.abs(raw - rounded) < 1e-9 ? Math.max(1, rounded) : Math.ceil(raw);
}

export function Calculator({ initialSlug, onQuote }: { initialSlug: string; onQuote: (quote: QuoteSelection) => void }) {
  const [slug, setSlug] = useState(initialSlug);
  const [presentation, setPresentation] = useState(0);
  const [mode, setMode] = useState<"area" | "dims">("area");
  const [area, setArea] = useState("20");
  const [len, setLen] = useState("5");
  const [hei, setHei] = useState("2,5");
  const [tile, setTile] = useState(9);
  const [joint, setJoint] = useState(1);
  const chipsRef = useRef<HTMLDivElement>(null);

  const product = products.find(p => p.slug === slug) ?? products[0];
  const isGrout = product.slug === "carateo-koratex";
  const coverage = product.coverage[Math.min(presentation, Math.max(0, product.coverage.length - 1))];
  const consumption = carateoTable[tile].values[joint];

  const meters = mode === "area" ? parseNumber(area) : parseNumber(len) * parseNumber(hei);
  const valid = Number.isFinite(meters) && meters >= MIN_AREA && meters <= MAX_AREA;
  const units = !valid ? null : isGrout ? packsFor(meters * consumption, 2000) : packsFor(meters, coverage.area);
  const pack = isGrout ? "Bolsa de 2 kg" : coverage.presentation;
  const [singular, plural] = packageNames[pack.split(" ")[0]] ?? ["unidad", "unidades"];
  const unitWord = units === 1 ? singular : plural;
  const sliderValue = Number.isFinite(meters) ? Math.min(SLIDER_MAX, Math.max(1, meters)) : 1;
  const fill = ((sliderValue - 1) / (SLIDER_MAX - 1)) * 100;

  const animated = useCountUp(units ?? 0);

  // keep the selected product chip visible in the scroller
  useEffect(() => {
    const box = chipsRef.current;
    const btn = box?.querySelector<HTMLElement>(`[aria-pressed="true"]`);
    if (box && btn) box.scrollTo({ left: btn.offsetLeft - box.clientWidth / 2 + btn.offsetWidth / 2, behavior: "smooth" });
  }, [slug]);

  function setMeters(v: number) {
    const clamped = Math.min(MAX_AREA, Math.max(1, Math.round(v * 100) / 100));
    setMode("area");
    setArea(nf.format(clamped).replace(/\./g, ""));
  }

  const message = units === null ? "" : [
    `Hola, KORATEX. Quisiera cotizar ${product.name}.`,
    `Cantidad estimada: ${units} ${unitWord} (${pack}).`,
    `Superficie: ${nf.format(meters)} m²${isGrout ? `, pieza ${carateoTable[tile].size}, junta ${jointWidths[joint]} mm` : ""}.`,
  ].join("\n");

  return (
    <section className="calc" id="calculadora" aria-labelledby="calc-title">
      <div className="wrap">
        <header className="sec-head sec-head-light">
          <div>
            <p className="eyebrow eyebrow-light"><i />Calculadora de rendimiento</p>
            <h2 id="calc-title" className="display">¿Cuánto material <em>necesitas?</em></h2>
          </div>
          <p className="sec-side">Elige el producto, indica la superficie y te decimos cuántos envases cotizar. Cálculo según el rendimiento del catálogo.</p>
        </header>

        <div className="calc-grid">
          <div className="calc-panel">
            <fieldset className="calc-field">
              <legend><span className="mono">01</span>Producto</legend>
              <div ref={chipsRef} className="calc-products" role="group" aria-label="Producto">
                {products.map(p => (
                  <button key={p.slug} type="button" aria-pressed={p.slug === slug} onClick={() => { setSlug(p.slug); setPresentation(0); }}>
                    <span className="calc-thumb"><Image src={p.image} alt="" fill sizes="56px" /></span>
                    <span>{p.short}</span>
                  </button>
                ))}
              </div>
            </fieldset>

            {(product.coverage.length > 1 || isGrout) && (
              <fieldset className="calc-field">
                <legend><span className="mono">02</span>{isGrout ? "Pieza y junta" : "Presentación"}</legend>
                {!isGrout && (
                  <div className="seg" role="group" aria-label="Presentación">
                    {product.coverage.map((c, i) => <button key={c.presentation} type="button" aria-pressed={i === presentation} onClick={() => setPresentation(i)}>{c.presentation}</button>)}
                  </div>
                )}
                {isGrout && (
                  <div className="calc-selects">
                    <label>Formato de la pieza
                      <select value={tile} onChange={e => setTile(Number(e.target.value))}>
                        {carateoTable.map((r, i) => <option key={r.size} value={i}>{r.size}</option>)}
                      </select>
                    </label>
                    <label>Ancho de junta
                      <select value={joint} onChange={e => setJoint(Number(e.target.value))}>
                        {jointWidths.map((w, i) => <option key={w} value={i}>{w} mm</option>)}
                      </select>
                    </label>
                  </div>
                )}
              </fieldset>
            )}

            <fieldset className="calc-field">
              <legend><span className="mono">{product.coverage.length > 1 || isGrout ? "03" : "02"}</span>Superficie</legend>
              <div className="seg seg-sm" role="group" aria-label="Forma de medir">
                <button type="button" aria-pressed={mode === "area"} onClick={() => { if (mode !== "area" && valid) setArea(nf.format(meters).replace(/\./g, "")); setMode("area"); }}>Metros cuadrados</button>
                <button type="button" aria-pressed={mode === "dims"} onClick={() => setMode("dims")}>Largo × alto</button>
              </div>

              {mode === "area" ? (
                <div className="calc-readout">
                  <label className="calc-big">
                    <span className="sr-only">Área en metros cuadrados</span>
                    <input type="text" inputMode="decimal" autoComplete="off" enterKeyHint="done" value={area}
                      aria-invalid={!valid} aria-describedby="area-help" style={{ width: `${Math.max(1, area.length) * 0.56 + 0.25}em`, fontSize: area.length > 5 ? "clamp(2.2rem, 5vw, 3.6rem)" : area.length > 3 ? "clamp(2.8rem, 6.4vw, 4.6rem)" : undefined }}
                      onChange={e => setArea(e.target.value.replace(/[^\d.,]/g, "").slice(0, 9))}
                      onFocus={e => e.currentTarget.select()} />
                    <span aria-hidden="true">m²</span>
                  </label>
                  <div className="calc-step">
                    <button type="button" aria-label="Restar 1 metro cuadrado" onClick={() => setMeters((valid ? meters : 1) - 1)} disabled={valid && meters <= 1}>−</button>
                    <button type="button" aria-label="Sumar 1 metro cuadrado" onClick={() => setMeters((valid ? meters : 0) + 1)}>+</button>
                  </div>
                </div>
              ) : (
                <div className="calc-dims">
                  <label>Largo (m)<input type="text" inputMode="decimal" autoComplete="off" value={len} onChange={e => setLen(e.target.value.replace(/[^\d.,]/g, "").slice(0, 7))} onFocus={e => e.currentTarget.select()} aria-invalid={!valid} /></label>
                  <span aria-hidden="true">×</span>
                  <label>Alto (m)<input type="text" inputMode="decimal" autoComplete="off" value={hei} onChange={e => setHei(e.target.value.replace(/[^\d.,]/g, "").slice(0, 7))} onFocus={e => e.currentTarget.select()} aria-invalid={!valid} /></label>
                  <output>= {valid ? nf.format(meters) : "—"} m²</output>
                </div>
              )}

              <div className="ruler" style={{ "--fill": `${fill}%` } as CSSProperties}>
                <input type="range" min={1} max={SLIDER_MAX} step={1} value={Math.round(sliderValue)}
                  aria-label="Ajustar superficie en metros cuadrados" aria-valuetext={`${nf.format(sliderValue)} metros cuadrados`}
                  onChange={e => setMeters(Number(e.target.value))} />
                <div className="ruler-scale" aria-hidden="true"><span>1</span><span>100</span><span>200</span><span>300</span><span>400</span><span>500 m²</span></div>
              </div>
              <p id="area-help" className={`calc-help${valid ? "" : " is-error"}`} role={valid ? undefined : "alert"}>
                {valid ? "Acepta decimales con coma o punto. Para más de 500 m² escríbelo en el campo." : "Indica una superficie mayor que 0 (puedes usar coma o punto para decimales)."}
              </p>
            </fieldset>
          </div>

          <div className="calc-result" aria-live="polite">
            <div className="calc-result-top">
              <div className="calc-result-pack"><Image src={product.image} alt="" fill sizes="(max-width: 900px) 40vw, 220px" /></div>
              <div>
                <p className="mono calc-muted">{product.category}</p>
                <h3>{product.name}</h3>
                <p className="calc-muted">{pack}</p>
              </div>
            </div>
            <p className="mono calc-muted">Necesitas aproximadamente</p>
            <p className="calc-count"><strong>{units === null ? "—" : animated}</strong><span>{units === null ? "" : unitWord}</span></p>
            <p className="calc-rate">
              {valid && <>Para <b>{nf.format(meters)} m²</b>. </>}
              {isGrout ? `Consumo de ${nf.format(consumption)} g/m² con pieza de ${carateoTable[tile].size} y junta de ${jointWidths[joint]} mm.` : `Rendimiento de ${nf.format(coverage.area)} m² por ${singular}.`} Redondeado a envases completos.
            </p>
            <div className="calc-actions">
              {units !== null ? (
                <>
                  <a className="btn btn-white" href={whatsappLink(message)} target="_blank" rel="noreferrer" data-magnetic>
                    <span className="btn-icon btn-icon-lead" aria-hidden="true"><WhatsAppIcon size={18} /></span><span className="btn-label">Cotizar por WhatsApp</span>
                  </a>
                  <a className="btn btn-outline-light" href="#contacto" onClick={() => onQuote({ slug: product.slug, units, presentation: pack })}>
                    <span className="btn-label">Llevar al formulario</span><span className="btn-icon" aria-hidden="true"><Arrow /></span>
                  </a>
                </>
              ) : <button className="btn btn-white" type="button" disabled><span className="btn-label">Indica la superficie</span></button>}
            </div>
            <Link className="link-arrow link-light" href={`/productos/${product.slug}`}>Ver ficha de {product.short} <span aria-hidden="true">→</span></Link>
            <p className="calc-note">Estimación referencial según el catálogo KORATEX. El consumo real varía según el soporte, el espesor y la aplicación.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

function useCountUp(value: number) {
  const [shown, setShown] = useState(value);
  const from = useRef(value);
  useEffect(() => {
    const dur = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 1 : 420;
    const start = performance.now(), a = from.current;
    let raf = 0;
    const step = (t: number) => {
      const k = Math.min(1, (t - start) / dur), e = 1 - Math.pow(1 - k, 3);
      setShown(Math.round(a + (value - a) * e));
      if (k < 1) raf = requestAnimationFrame(step); else from.current = value;
    };
    raf = requestAnimationFrame(step);
    return () => { cancelAnimationFrame(raf); from.current = value; };
  }, [value]);
  return shown;
}
