"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { KoratexSymbol } from "./brand/KoratexSymbol";

// Brand intro: the trowel comb is drawn stroke by stroke, the plate and the K flag
// settle, the wordmark is revealed and the curtain lifts along the trowel angle.
// Shown once per session; it waits for the real page load (capped) and never blocks
// content (pure CSS fallback hides it if JavaScript fails).
export function Loader() {
  const [state, setState] = useState<"show" | "leave" | "gone">("show");

  useEffect(() => {
    const seen = sessionStorage.getItem("k-intro");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (seen) { document.documentElement.classList.add("intro-done"); const t = window.setTimeout(() => setState("gone"), 0); return () => window.clearTimeout(t); }
    sessionStorage.setItem("k-intro", "1");
    const minShow = reduce ? 200 : 1500; // time for the mark to finish drawing
    const start = performance.now();
    let done = false;
    const finish = () => {
      if (done) return; done = true;
      const wait = Math.max(0, minShow - (performance.now() - start));
      window.setTimeout(() => {
        setState("leave");
        document.documentElement.classList.add("intro-done");
        window.setTimeout(() => setState("gone"), reduce ? 200 : 1000);
      }, wait);
    };
    const fonts = document.fonts?.ready ?? Promise.resolve();
    const loaded = document.readyState === "complete" ? Promise.resolve() : new Promise<void>(r => window.addEventListener("load", () => r(), { once: true }));
    Promise.all([fonts, loaded]).then(finish);
    const cap = window.setTimeout(finish, 3200);
    return () => window.clearTimeout(cap);
  }, []);

  if (state === "gone") return null;
  return (
    <div className={`intro ${state === "leave" ? "is-leaving" : ""}`} role="status" aria-label="Cargando KORATEX">
      <div className="intro-panel intro-panel-a" />
      <div className="intro-panel intro-panel-b" />
      <div className="intro-core">
        <KoratexSymbol className="intro-symbol" decorative idPrefix="intro" />
        <div className="intro-word"><Image src="/brand/koratex-wordmark.png" alt="" width={1036} height={255} preload /></div>
        <p className="intro-tag"><span>Tecnología</span><span>para</span><span>construir</span></p>
        <div className="intro-bar" aria-hidden="true"><i /></div>
      </div>
    </div>
  );
}
