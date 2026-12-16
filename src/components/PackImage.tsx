"use client";

import Image from "next/image";
import { useState } from "react";

export function PackImage() {
  const [loaded, setLoaded] = useState(false);
  return <div className="pack-stage" data-ready={loaded}>
    <span className="pack-loading" aria-hidden="true" />
    <Image src="/img/productos/mortero-adhesivo-c2.webp" alt="Frente y reverso del saco de Mortero Adhesivo C2 de 22,5 kg" width={860} height={930} preload sizes="(max-width: 740px) 67vw, 34vw" quality={90} onLoad={() => setLoaded(true)} onError={() => setLoaded(true)} />
  </div>;
}
