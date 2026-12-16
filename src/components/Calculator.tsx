"use client";

import { useState, type CSSProperties, type KeyboardEvent } from "react";
import Image from "next/image";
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

const minArea = 1;
const maxArea = 500;
const quantityFormat = new Intl.NumberFormat("es-VE", { maximumFractionDigits: 10 });
const packageNames: Record<string, [string, string]> = {
  Saco: ["saco", "sacos"],
  Bolsa: ["bolsa", "bolsas"],
  Galón: ["galón", "galones"],
  Cuñete: ["cuñete", "cuñetes"],
};

function withinScale(value: number) {
  return Math.min(maxArea, Math.max(minArea, value));
}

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
  const meters = /^\d+(?:[.,]\d*)?$/.test(area) ? Number(area.replace(",", ".")) : NaN;
  const valid = Number.isFinite(meters) && meters >= minArea && meters <= maxArea;
  const sliderValue = Number.isFinite(meters) ? withinScale(meters) : minArea;
  const packsNeeded = isGrout ? meters * consumption / 2000 : meters / coverage.area;
  // An exact decimal multiple can land one floating-point step above an integer.
  const nearestPack = Math.round(packsNeeded);
  const units = valid ? (Math.abs(packsNeeded - nearestPack) <= Number.EPSILON * packsNeeded ? nearestPack : Math.ceil(packsNeeded)) : null;
  const pack = isGrout ? "Bolsa de 2 kg" : coverage.presentation;
  const [singular, plural] = packageNames[pack.split(" ")[0]] ?? ["unidad", "unidades"];
  const resultUnit = units === 1 ? singular : plural;

  function adjustArea(change: number) {
    setArea(quantityFormat.format(withinScale(sliderValue + change)));
  }

  function onRangeKey(event: KeyboardEvent<HTMLInputElement>) {
    // A native range with step="any" preserves manually entered decimals. Arrow keys
    // use whole square metres consistently across browsers.
    const changes: Record<string, number> = { ArrowLeft: -1, ArrowDown: -1, ArrowRight: 1, ArrowUp: 1, PageDown: -10, PageUp: 10 };
    if (event.key in changes) {
      event.preventDefault();
      adjustArea(changes[event.key]);
    }
  }

  return (
    <section className="calculator wrap" id="calculadora" aria-labelledby="calc-title">
      <header className="calc-intro">
        <div><p className="family">Calculadora de rendimiento</p><h2 id="calc-title">¿Cuánto material necesitas?</h2></div>
        <p>Elige tu producto y ajusta la superficie para saber cuántos envases cotizar.</p>
      </header>

      <div className="calc-desk">
        <div className="calc-controls">
          <div className="calc-selection">
            <label>Producto
              <select id="calc-product" value={product.slug} onChange={event => {
                setSlug(event.target.value);
                setPresentation(0);
              }}>
                {products.map(item => <option key={item.slug} value={item.slug}>{item.name}</option>)}
              </select>
            </label>
            {product.coverage.length > 1 && <label>Presentación
              <select id="presentation" value={presentation} onChange={event => setPresentation(Number(event.target.value))}>
                {product.coverage.map((item, index) => <option key={item.presentation} value={index}>{item.presentation}</option>)}
              </select>
            </label>}
          </div>
          {isGrout && <div className="calc-joints">
            <label>Formato de la pieza
              <select id="tile" value={tile} onChange={event => setTile(Number(event.target.value))}>
                {carateoTable.map((row, index) => <option key={row.size} value={index}>{row.size}</option>)}
              </select>
            </label>
            <label>Ancho de junta
              <select id="joint" value={joint} onChange={event => setJoint(Number(event.target.value))}>
                {jointWidths.map((width, index) => <option key={width} value={index}>{width} mm</option>)}
              </select>
            </label>
          </div>}

          <div className="calc-measure">
            <label htmlFor="area">Área de la superficie</label>
            <div className="calc-readout">
              <div className="calc-digits">
                <input id="area" type="text" inputMode="decimal" autoComplete="off" spellCheck={false}
                  aria-label="Área de la superficie en metros cuadrados" aria-invalid={!valid} aria-describedby={valid ? undefined : "area-error"}
                  style={{ width: Math.min(6, Math.max(2, area.length)) + "ch" }}
                  value={area} onChange={event => setArea(event.target.value)} />
                <span aria-hidden="true">m²</span>
              </div>
              <div className="calc-step">
                <button type="button" aria-label="Restar un metro cuadrado" disabled={sliderValue <= minArea} onClick={() => adjustArea(-1)}>−</button>
                <button type="button" aria-label="Sumar un metro cuadrado" disabled={sliderValue >= maxArea} onClick={() => adjustArea(1)}>+</button>
              </div>
            </div>
            <div className="calc-ruler" style={{ "--fill": ((sliderValue - minArea) / (maxArea - minArea) * 100) + "%" } as CSSProperties}>
              <input id="area-slider" type="range" min={minArea} max={maxArea} step="any" value={sliderValue}
                aria-label="Ajustar área de la superficie" aria-valuetext={quantityFormat.format(sliderValue) + " metros cuadrados"}
                onKeyDown={onRangeKey} onChange={event => setArea(String(Math.round(Number(event.target.value))))} />
              <div className="calc-scale" aria-hidden="true"><span>1 m²</span><span>250</span><span>500 m²</span></div>
            </div>
            {!valid && <p className="calc-error" id="area-error">Introduce un área entre 1 y 500 m².</p>}
          </div>
        </div>

        <div className="calc-result">
          <div className="calc-product-line">
            <div className="calc-pack"><Image src={product.image} alt="" fill sizes="88px" /></div>
            <div><p className="calc-kicker">{product.category}</p><h3>{product.name}</h3><p>{pack}</p></div>
          </div>
          <div className="calc-result-body">
            <p className="calc-kicker">Cantidad estimada</p>
            <p className="calc-count" role="status" aria-atomic="true"><strong id="total">{units ?? "—"}</strong> {units !== null && <span>{resultUnit}</span>}</p>
            <p className="calc-rate" id="estimate">{isGrout ? `${quantityFormat.format(consumption)} g/m² según la pieza y la junta.` : `${quantityFormat.format(coverage.area)} m² por ${singular}.`} Redondeo a envases completos.</p>
          </div>
          <div className="actions">
            {units !== null
              ? <a className="button" id="quote-result" href="#contacto" onClick={() => onQuote({ slug: product.slug, units, presentation: pack })}>Cotizar esta cantidad <span aria-hidden="true">→</span></a>
              : <button className="button" type="button" disabled>Cotizar esta cantidad</button>}
            <Link className="textlink" href={`/productos/${product.slug}`}>Ver ficha</Link>
          </div>
        </div>
      </div>
      <p className="calc-footnote">Estimación según el catálogo KORATEX. El consumo puede variar según el soporte y la aplicación.</p>
    </section>
  );
}
