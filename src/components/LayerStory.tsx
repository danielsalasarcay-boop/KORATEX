"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { products } from "@/data/products";
import { WallScene } from "@/components/WallScene";

const stages = [
  { number: "01", title: "Pegar", detail: "Uniones firmes para cerámica y porcelanato.", product: "mortero-adhesivo-c2", label: "Mortero Adhesivo C2", material: "adhesive" },
  { number: "02", title: "Alisar", detail: "Una superficie uniforme, lista para recibir color.", product: "friso-pre-listo", label: "Friso Pre Listo", material: "plaster" },
  { number: "03", title: "Proteger", detail: "Color y protección para el acabado que permanece.", product: "supra-koracolor", label: "Supra+ Koracolor", material: "finish" },
] as const;

export function LayerStory() {
  const [active, setActive] = useState(0);
  const stage = stages[active];
  const product = products.find(({ slug }) => slug === stage.product)!;

  return (
    <section className="layer-story" id="sistema" aria-labelledby="layer-title">
      <div className="layer-copy">
        <span className="eyebrow"><span /> EL SISTEMA KORATEX</span>
        <p className="layer-index">CADA ETAPA CUENTA · {stage.number} / 03</p>
        <h2 id="layer-title">Una buena obra<br />se nota <em>en cada capa.</em></h2>
        <p className="layer-intro">Elige el resultado que buscas. Encuentra el material indicado y llévalo a tu obra.</p>
        <div className="layer-tabs" role="tablist" aria-label="Explora soluciones por etapa">
          {stages.map((item, index) => (
            <button key={item.number} type="button" role="tab" aria-selected={active === index} className={active === index ? "layer-tab active" : "layer-tab"} onClick={() => setActive(index)}>
              <span>{item.number}</span>{item.title}<b aria-hidden="true">↗</b>
            </button>
          ))}
        </div>
        <p className="layer-detail" aria-live="polite">{stage.detail}</p>
        <Link className="layer-product-link" href={`/productos/${product.slug}`}>Descubre {stage.label} <span aria-hidden="true">→</span></Link>
      </div>

      <div className={`layer-visual layer-3d ${stage.material}`}>
        <div className="layer-visual-top"><span>MODELO 3D · SISTEMA KORATEX</span><span>GIRA ↗</span></div>
        <WallScene stage={active} />
        <div className="scene-axis"><span>01 / SOPORTE</span><i /><span>02 / MEZCLA</span><i /><span>03 / ACABADO</span></div>
        <div className="layer-product">
          <div><span>EL PRODUCTO</span><strong>{stage.number} / 03</strong></div>
          <Image src={product.image} alt={`Empaque de ${product.name}`} width={220} height={195} sizes="220px" />
          <b>{product.name}</b>
        </div>
        <p className="layer-footnote">ARRASTRA PARA GIRAR · ELIGE UNA ETAPA <span>✳</span></p>
      </div>
    </section>
  );
}
