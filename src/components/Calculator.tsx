"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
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

export function Calculator() {
  const [area, setArea] = useState(20);
  const [productSlug, setProductSlug] = useState(products[0].slug);
  const [presentation, setPresentation] = useState(0);
  const [tile, setTile] = useState(9);
  const [joint, setJoint] = useState(1);
  const product = products.find(({ slug }) => slug === productSlug) ?? products[0];
  const coverage = product.coverage[presentation];
  const carateoConsumption = carateoTable[tile].values[joint];
  const units = useMemo(() => {
    if (productSlug === "carateo-koratex") return Math.ceil((area * carateoConsumption) / 2000);
    return coverage ? Math.ceil(area / coverage.area) : null;
  }, [area, carateoConsumption, coverage, productSlug]);

  return (
    <section className="calculator-section section-pad" id="calculadora" aria-labelledby="calc-heading">
      <div className="calc-intro"><div className="eyebrow"><span /> PLANIFICA TU COMPRA</div><h2 id="calc-heading">Lleva a tu obra<br /><em>lo que necesita.</em></h2><p>Calcula unidades por área y presentación. Para Carateo, ajusta el formato de la pieza y el ancho de junta.</p><span className="calc-note">Estimación según los rendimientos publicados en el catálogo KORATEX. El consumo real puede cambiar según el soporte, el espesor y la aplicación.</span></div>
      <div className="calculator">
        <div className="calc-top"><span>CALCULADORA DE PRODUCTO</span><span className="calc-icon">✳</span></div>
        <label htmlFor="calc-product">¿Qué vas a aplicar?</label>
        <select className="calc-select" id="calc-product" value={productSlug} onChange={(event) => { setProductSlug(event.target.value); setPresentation(0); }}>
          {products.map((item) => <option key={item.slug} value={item.slug}>{item.name}</option>)}
        </select>
        <label className="area-label" htmlFor="area-number">Área de la superficie <span>m²</span></label>
        <div className="range-value"><input id="area-number" aria-label="Área en metros cuadrados" type="number" min="1" max="100000" value={area} onChange={(event) => setArea(Math.max(1, Number(event.target.value) || 1))} /><small>m²</small></div>
        <input aria-label="Ajustar área" id="area-slider" type="range" min="1" max="500" value={Math.min(area, 500)} onChange={(event) => setArea(Number(event.target.value))} />
        <div className="range-ends"><span>1 m²</span><span>500 m²</span></div>
        {productSlug === "carateo-koratex" ? <>
          <div className="carateo-fields"><label htmlFor="tile-size">Formato de la pieza<select className="calc-select" id="tile-size" value={tile} onChange={(event) => setTile(Number(event.target.value))}>{carateoTable.map((row, index) => <option key={row.size} value={index}>{row.size}</option>)}</select></label><label htmlFor="joint-width">Ancho de junta<select className="calc-select" id="joint-width" value={joint} onChange={(event) => setJoint(Number(event.target.value))}>{jointWidths.map((width, index) => <option key={width} value={index}>{width} mm</option>)}</select></label></div>
          <p className="calc-source">Consumo de catálogo: {carateoConsumption.toLocaleString("es-VE")} g/m² · bolsa de 2 kg</p>
        </> : <>
          <label className="coverage-label" htmlFor="presentation">Presentación <span>Rendimiento: {coverage?.area} m² / unidad</span></label>
          <select className="calc-select" id="presentation" value={presentation} onChange={(event) => setPresentation(Number(event.target.value))}>{product.coverage.map((item, index) => <option key={item.presentation} value={index}>{item.presentation}</option>)}</select>
        </>}
        <div className="calc-result" aria-live="polite"><div><small>UNIDADES ESTIMADAS</small><strong>{units ?? "—"}</strong></div><span>{productSlug === "carateo-koratex" ? `Bolsa de 2 kg · junta ${jointWidths[joint]} mm · pieza ${carateoTable[tile].size}` : coverage?.note}<br />Redondeo a unidades completas.</span></div>
        <Link href={`/productos/${product.slug}`} className="calc-cta">Ver ficha de {product.name} <ArrowRight size={15} /></Link>
      </div>
    </section>
  );
}
