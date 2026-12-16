"use client";

import { useState } from "react";
import { products, productCategories } from "@/data/products";
import { ProductCard } from "./ProductCard";

export function ProductCatalog() {
  const [category, setCategory] = useState<string>("Todos");
  const selected = category === "Todos" ? products : products.filter(p => p.category === category);
  return <section id="productos" className="catalog wrap" aria-labelledby="catalog-title">
    <div className="section-heading"><h2 id="catalog-title">Catálogo de productos</h2><a href="/docs/catalogo-koratex.pdf" className="textlink" target="_blank" rel="noreferrer">Catálogo PDF <span aria-hidden="true">↗</span></a></div>
    <div className="filters" role="group" aria-label="Categorías de producto">{productCategories.map(c => <button key={c} aria-pressed={c === category} onClick={() => setCategory(c)}>{c}</button>)}</div>
    <p className="count" aria-live="polite">{selected.length} {selected.length === 1 ? "producto" : "productos"}</p>
    <div className="product-grid">{selected.map(p => <ProductCard key={p.slug} product={p} />)}</div>
  </section>;
}
