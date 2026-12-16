"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, type CSSProperties, type PointerEvent } from "react";
import { categoryTone, type KoratexProduct } from "@/data/products";
import { Arrow } from "./SiteHeader";

// Product card with a 3D tilt that follows the pointer; the pack floats above its stage.
export function ProductCard({ product, index = 0 }: { product: KoratexProduct; index?: number }) {
  const card = useRef<HTMLAnchorElement>(null);
  const tone = categoryTone[product.category];

  function move(e: PointerEvent<HTMLAnchorElement>) {
    if (e.pointerType !== "mouse" || !card.current) return;
    const r = card.current.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
    card.current.style.setProperty("--rx", `${(-y * 10).toFixed(2)}deg`);
    card.current.style.setProperty("--ry", `${(x * 12).toFixed(2)}deg`);
    card.current.style.setProperty("--gx", `${((x + 0.5) * 100).toFixed(1)}%`);
    card.current.style.setProperty("--gy", `${((y + 0.5) * 100).toFixed(1)}%`);
  }
  function leave() {
    card.current?.style.setProperty("--rx", "0deg");
    card.current?.style.setProperty("--ry", "0deg");
  }

  return (
    <Link ref={card} className="pcard reveal" href={`/productos/${product.slug}`} onPointerMove={move} onPointerLeave={leave}
      style={{ "--tone": tone.bg, "--delay": `${(index % 4) * 70}ms` } as CSSProperties}>
      <div className="pcard-stage">
        <span className="pcard-tag">{product.category}</span>
        <span className="pcard-glow" aria-hidden="true" />
        <div className="pcard-pack">
          <Image src={product.image} alt={`Empaque de ${product.name}`} fill sizes="(max-width: 640px) 78vw, (max-width: 1024px) 45vw, 24vw" />
        </div>
        <span className="pcard-shadow" aria-hidden="true" />
      </div>
      <div className="pcard-body">
        <h3>{product.name}</h3>
        <p>{product.subtitle}</p>
        <div className="pcard-foot">
          <span>{product.presentation.split(".")[0]}</span>
          <span className="pcard-go" aria-hidden="true"><Arrow /></span>
        </div>
      </div>
    </Link>
  );
}
