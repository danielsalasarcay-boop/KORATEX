"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { getProduct } from "@/data/products";
import { Arrow } from "./SiteHeader";

const steps = [
  { n: "01", layer: "Friso", slug: "friso-pre-listo", text: "Regulariza la pared de bloque de arcilla o concreto. Se aplica a mano o proyectado con máquina: solo agrega agua." },
  { n: "02", layer: "Estuco", slug: "estuco-koratex", text: "Encamisa el friso y deja una superficie lisa y uniforme. Ayuda a evitar grietas y reduce la absorción de pintura." },
  { n: "03", layer: "Pintura", slug: "supra-koracolor", text: "Protege y da color. Koracolor Mate para obras de volumen o Supra+ para fachadas expuestas a la intemperie." },
];
const layers = ["base", "friso", "estuco", "pintura"];
const faces = ["front", "back", "left", "right", "top", "bottom"];
const clamp01 = (v: number) => Math.min(1, Math.max(0, v));

export function SystemStory() {
  const root = useRef<HTMLElement>(null);
  const [step, setStep] = useState(0);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const total = r.height - window.innerHeight;
      const p = total > 0 ? clamp01(-r.top / total) : 0;
      const open = clamp01(p / 0.25);
      el.style.setProperty("--open", open.toFixed(4));
      el.style.setProperty("--sp", p.toFixed(4));
      const s = p < 0.42 ? 0 : p < 0.7 ? 1 : 2;
      setStep(prev => prev === s ? prev : s);
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => { window.removeEventListener("scroll", on); window.removeEventListener("resize", on); cancelAnimationFrame(raf); };
  }, []);

  function jump(i: number) {
    const el = root.current;
    if (!el) return;
    const total = el.offsetHeight - window.innerHeight;
    const target = el.getBoundingClientRect().top + window.scrollY + total * [0.3, 0.56, 0.84][i];
    window.scrollTo({ top: target, behavior: "smooth" });
  }

  return (
    <section ref={root} id="sistema" className="system" aria-labelledby="system-title" style={{ "--step": step } as CSSProperties}>
      <div className="system-stage">
        <div className="system-copy">
          <p className="eyebrow eyebrow-light"><i />Sistema KORATEX®</p>
          <h2 id="system-title" className="display">De la pared <em>al acabado.</em></h2>
          <ol className="system-steps">
            {steps.map((s, i) => {
              const p = getProduct(s.slug)!;
              return (
                <li key={s.n} className={i === step ? "is-on" : undefined}>
                  <button type="button" className="system-step-head" onClick={() => jump(i)} aria-expanded={i === step}>
                    <span className="mono">{s.n}</span><strong>{s.layer}</strong><i aria-hidden="true" />
                  </button>
                  <div className="system-step-body"><div>
                    <p>{s.text}</p>
                    <Link className="system-prod" href={`/productos/${s.slug}`}>
                      <span className="system-thumb"><Image src={p.image} alt="" fill sizes="64px" /></span>
                      <span><small>{p.category}</small>{p.name}</span>
                      <span className="pcard-go" aria-hidden="true"><Arrow /></span>
                    </Link>
                  </div></div>
                </li>
              );
            })}
          </ol>
        </div>

        <div className="wall3d" aria-hidden="true">
          <div className="wall-rot">
            {layers.map((name, i) => (
              <div key={name} className={`slab slab-${name}${i === step + 1 ? " is-sel" : ""}`} style={{ "--i": i } as CSSProperties}>
                {faces.map(f => <i key={f} className={`face ${f}`} />)}
                {i > 0 && <span className="slab-label"><b>{String(i).padStart(2, "0")}</b>{steps[i - 1].layer}</span>}
              </div>
            ))}
          </div>
          <div className="wall-floor" />
        </div>
      </div>
    </section>
  );
}
