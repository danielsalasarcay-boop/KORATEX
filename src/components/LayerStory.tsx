"use client";

import { useState } from "react";
import Link from "next/link";
import { WallScene } from "./WallScene";
import { getProduct } from "@/data/products";

const stages = [
  { name:"Friso", slug:"friso-pre-listo", use:"Regulariza la pared de bloque o concreto antes de aplicar el estuco." },
  { name:"Estuco", slug:"estuco-koratex", use:"Alisa la superficie del friso y deja la pared lista para pintar." },
  { name:"Pintura", slug:"mate-koracolor", use:"Aporta un acabado mate sobre la superficie preparada." },
];
export function LayerStory() {
  const [stage,setStage]=useState(0);
  const selected=stages[stage];
  return <section className="layer-study wrap" id="sistema"><div><p className="family">Explorador 3D</p><h2>De la pared<br />al acabado</h2><p>Separa las capas para ver dónde se aplica cada material.</p><div className="stage-tabs" role="group" aria-label="Capa del revestimiento">{stages.map((s,i)=><button key={s.slug} aria-pressed={i===stage} onClick={()=>setStage(i)}>{s.name}</button>)}</div><div className="stage-info" aria-live="polite"><p>{selected.use}</p><Link className="textlink" href={`/productos/${selected.slug}`}>{getProduct(selected.slug)?.name} <span aria-hidden="true">→</span></Link></div></div><WallScene stage={stage} /></section>;
}
