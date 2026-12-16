"use client";

import Image from "next/image";
import { useRef, type PointerEvent } from "react";

export function ProductHeroImage({ src, alt }: { src: string; alt: string }) {
  const box = useRef<HTMLDivElement>(null);
  function move(e: PointerEvent<HTMLDivElement>) {
    if (e.pointerType !== "mouse" || !box.current) return;
    const r = box.current.getBoundingClientRect();
    box.current.style.setProperty("--rx", `${(-((e.clientY - r.top) / r.height - 0.5) * 12).toFixed(2)}deg`);
    box.current.style.setProperty("--ry", `${(((e.clientX - r.left) / r.width - 0.5) * 16).toFixed(2)}deg`);
  }
  return (
    <div ref={box} className="pdp-stage" onPointerMove={move} onPointerLeave={() => { box.current?.style.setProperty("--rx", "0deg"); box.current?.style.setProperty("--ry", "0deg"); }}>
      <span className="pdp-ring" aria-hidden="true" />
      <div className="pdp-pack"><Image src={src} alt={alt} fill sizes="(max-width: 900px) 90vw, 46vw" preload quality={90} /></div>
      <span className="pdp-shadow" aria-hidden="true" />
    </div>
  );
}
