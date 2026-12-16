"use client";

import { useEffect, useRef, useState } from "react";
import { products, productCategories } from "@/data/products";
import { ProductCard } from "./ProductCard";

export function ProductCatalog() {
  const [category, setCategory] = useState<string>("Todos");
  const [index, setIndex] = useState(0);
  const chips = useRef<HTMLDivElement>(null);
  const indicator = useRef<HTMLSpanElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const selected = category === "Todos" ? products : products.filter(p => p.category === category);

  useEffect(() => {
    const box = chips.current, ind = indicator.current;
    if (!box || !ind) return;
    const place = () => {
      const btn = box.querySelector<HTMLElement>(`button[aria-pressed="true"]`);
      if (!btn) return;
      ind.style.width = `${btn.offsetWidth}px`;
      ind.style.transform = `translateX(${btn.offsetLeft}px)`;
    };
    place();
    window.addEventListener("resize", place);
    return () => window.removeEventListener("resize", place);
  }, [category]);

  // mobile carousel progress
  useEffect(() => {
    const el = track.current;
    if (!el) return;
    el.scrollTo({ left: 0 });
    const onScroll = () => {
      const card = el.firstElementChild as HTMLElement | null;
      if (!card) return;
      setIndex(Math.round(el.scrollLeft / (card.offsetWidth + 14)));
    };
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => el.removeEventListener("scroll", onScroll);
  }, [category]);

  return (
    <section id="productos" className="catalog" aria-labelledby="catalog-title">
      <div className="wrap">
        <header className="sec-head">
          <div>
            <p className="eyebrow"><i />Nuestras líneas</p>
            <h2 id="catalog-title" className="display">Materiales que dan <em>forma al futuro.</em></h2>
          </div>
          <div className="sec-side">
            <p>Ocho referencias para cada etapa de la obra: pegar, frisar, estucar, pintar e impermeabilizar.</p>
            <a href="/docs/catalogo-koratex.pdf" className="link-arrow" target="_blank" rel="noreferrer">Catálogo completo (PDF) <span aria-hidden="true">↗</span></a>
          </div>
        </header>

        <div className="chips-row">
          <div ref={chips} className="chips" role="group" aria-label="Filtrar por línea de producto">
            <span ref={indicator} className="chips-ind" aria-hidden="true" />
            {productCategories.map(c => (
              <button key={c} type="button" aria-pressed={c === category} onClick={() => setCategory(c)}>{c}</button>
            ))}
          </div>
          <p className="count" aria-live="polite">{String(selected.length).padStart(2, "0")} {selected.length === 1 ? "producto" : "productos"}</p>
        </div>
      </div>

      <div ref={track} className="pgrid" key={category}>
        {selected.map((p, i) => <ProductCard key={p.slug} product={p} index={i} />)}
      </div>
      {selected.length > 1 && <div className="pdots" aria-hidden="true">{selected.map((p, i) => <i key={p.slug} className={i === index ? "on" : undefined} />)}</div>}
    </section>
  );
}
