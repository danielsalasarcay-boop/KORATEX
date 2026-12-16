"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, type CSSProperties } from "react";
import { KoratexSymbol } from "./brand/KoratexSymbol";
import { Arrow } from "./SiteHeader";

const C = 500;
const lines = [
  { label: "ADHESIVOS", angle: -90, href: "/productos/mortero-adhesivo-c2" },
  { label: "ACABADOS", angle: -25, href: "/productos/friso-pre-listo" },
  { label: "ESTUCOS", angle: 35, href: "/productos/estuco-koratex" },
  { label: "PINTURAS", angle: 155, href: "/productos/supra-koracolor" },
  { label: "IMPERMEABILIZANTES", angle: 95, href: "/productos/ama-flex" },
];
const pol = (r: number, deg: number) => {
  const a = (deg * Math.PI) / 180;
  return [Math.round((C + r * Math.cos(a)) * 10) / 10, Math.round((C + r * Math.sin(a)) * 10) / 10];
};
const ticks = Array.from({ length: 72 }, (_, i) => {
  const deg = i * 5, long = i % 6 === 0;
  const [x1, y1] = pol(long ? 296 : 312, deg), [x2, y2] = pol(338, deg);
  return { x1, y1, x2, y2, long };
});

const manifesto = "Desarrollamos y producimos soluciones tecnológicas de alto rendimiento para la construcción, con calidad comprobada y respaldo técnico en cada proyecto.".split(" ");

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const seg = (p: number, a: number, b: number) => clamp01((p - a) / (b - a));
const ease = (t: number) => 1 - Math.pow(1 - t, 3);

export function HeroCompass() {
  const root = useRef<HTMLElement>(null);
  const compass = useRef<HTMLDivElement>(null);
  const needle = useRef<SVGGElement>(null);

  useEffect(() => {
    const el = root.current, comp = compass.current;
    if (!el || !comp) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const words = Array.from(el.querySelectorAll<HTMLElement>(".mf-word"));
    let raf = 0;
    const update = () => {
      raf = 0;
      const rect = el.getBoundingClientRect();
      const total = rect.height - window.innerHeight;
      const p = total > 0 ? clamp01(-rect.top / total) : 0;
      const turn = ease(seg(p, 0, 0.42));
      const reveal = ease(seg(p, 0.22, 0.58));
      el.style.setProperty("--turn", turn.toFixed(4));
      el.style.setProperty("--reveal", reveal.toFixed(4));
      el.style.setProperty("--copy", seg(p, 0, 0.22).toFixed(4));
      el.style.setProperty("--fade-sketch", seg(p, 0.45, 0.6).toFixed(4));
      const wp = seg(p, 0.56, 0.9);
      words.forEach((w, i) => { w.style.opacity = String(0.14 + 0.86 * clamp01(wp * words.length - i)); });
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    // the red needle follows the pointer (desktop) or drifts slowly (touch)
    let target = -90, current = -90, spin = 0;
    const fine = window.matchMedia("(pointer: fine)").matches;
    const onMove = (e: PointerEvent) => {
      const r = comp.getBoundingClientRect();
      target = (Math.atan2(e.clientY - (r.top + r.height / 2), e.clientX - (r.left + r.width / 2)) * 180) / Math.PI;
    };
    if (fine && !reduce) window.addEventListener("pointermove", onMove, { passive: true });
    let loop = 0;
    const tick = () => {
      if (!fine) target = -90 + Math.sin(performance.now() / 2400) * 40;
      let d = target - current;
      d = ((d + 540) % 360) - 180;
      current += d * 0.08;
      spin += 0.02;
      needle.current?.setAttribute("transform", `rotate(${(current + 90).toFixed(2)} ${C} ${C})`);
      comp.style.setProperty("--spin", `${spin.toFixed(2)}deg`);
      loop = requestAnimationFrame(tick);
    };
    if (!reduce) loop = requestAnimationFrame(tick);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      window.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(raf); cancelAnimationFrame(loop);
    };
  }, []);

  return (
    <section ref={root} className="hero" id="inicio" aria-labelledby="hero-title">
      <div className="hero-stage">
        <div className="hero-grid" aria-hidden="true" />

        <div className="hero-photo" aria-hidden="true">
          <Image src="/img/obra/hero-koratex.webp" alt="" fill sizes="100vw" quality={80} />
          <div className="hero-photo-shade" />
        </div>

        <div ref={compass} className="compass" aria-hidden="true">
          <svg viewBox="0 0 1000 1000" className="compass-svg">
            <defs>
              <filter id="sketch" x="-5%" y="-5%" width="110%" height="110%">
                <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="7" />
                <feDisplacementMap in="SourceGraphic" scale="5" />
              </filter>
              <pattern id="hatch" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0V8" stroke="#1e1e1e" strokeWidth="2.4" /></pattern>
            </defs>
            <g className="sk" filter="url(#sketch)" fill="none" stroke="#1e1e1e" strokeLinecap="round">
              <circle className="draw" pathLength={1} cx={C} cy={C} r="372" strokeWidth="3" style={{ "--d": "0s" } as CSSProperties} />
              <circle className="draw" pathLength={1} cx={C + 3} cy={C - 2} r="364" strokeWidth="1.5" style={{ "--d": ".15s" } as CSSProperties} />
              <circle className="draw" pathLength={1} cx={C} cy={C} r="286" strokeWidth="2.5" style={{ "--d": ".3s" } as CSSProperties} />
              <circle className="draw" pathLength={1} cx={C} cy={C} r="206" strokeWidth="3" style={{ "--d": ".45s" } as CSSProperties} />
              <circle className="draw" pathLength={1} cx={C - 2} cy={C + 2} r="198" strokeWidth="1.2" style={{ "--d": ".55s" } as CSSProperties} />
              <g className="compass-ticks">
                {ticks.map((t, i) => <line key={i} x1={t.x1} y1={t.y1} x2={t.x2} y2={t.y2} strokeWidth={t.long ? 3 : 1.6} />)}
              </g>
              {lines.map((l, i) => {
                const [x1, y1] = pol(214, l.angle), [x2, y2] = pol(452, l.angle);
                const [ax, ay] = pol(470, l.angle), [bx, by] = pol(436, l.angle - 3.2), [cx, cy] = pol(436, l.angle + 3.2);
                return <g key={l.label} className="draw-g" style={{ "--d": `${0.6 + i * 0.12}s` } as CSSProperties}>
                  <path className="draw" pathLength={1} d={`M${x1} ${y1}L${x2} ${y2}`} strokeWidth="2.6" />
                  <path className="draw" pathLength={1} d={`M${x1 + 4} ${y1 - 3}L${x2 + 3} ${y2 - 4}`} strokeWidth="1" />
                  <path d={`M${ax} ${ay}L${bx} ${by}L${cx} ${cy}Z`} fill="url(#hatch)" strokeWidth="2.5" className="pop" />
                </g>;
              })}
            </g>
            <circle className="draw compass-red" pathLength={1} cx={C + 6} cy={C - 4} r="330" fill="none" stroke="#EF3E2D" strokeWidth="3.5" style={{ "--d": ".9s" } as CSSProperties} />
            <g ref={needle} className="compass-needle">
              <path d={`M${C} ${C - 382}L${C - 14} ${C - 344}L${C + 14} ${C - 344}Z`} fill="#EF3E2D" />
              <path d={`M${C} ${C - 344}V${C - 214}`} stroke="#EF3E2D" strokeWidth="2" strokeDasharray="4 6" />
            </g>
            {lines.map(l => {
              const [x, y] = pol(500, l.angle);
              const anchor = Math.cos((l.angle * Math.PI) / 180) > 0.3 ? "start" : Math.cos((l.angle * Math.PI) / 180) < -0.3 ? "end" : "middle";
              return <text key={l.label} className="compass-label pop" x={x} y={y + 8} textAnchor={anchor}>{l.label}</text>;
            })}
            <circle cx={C} cy={C} r="178" fill="#fff" className="compass-core" />
          </svg>
          <div className="compass-symbol"><KoratexSymbol decorative idPrefix="hero" className="hero-symbol" /></div>
        </div>

        <div className="hero-copy">
          <p className="kicker"><i className="dot" />Morteros secos · Hecho en Venezuela</p>
          <h1 id="hero-title"><span className="line"><span>Tecnología</span></span><span className="line"><span>para <em>construir.</em></span></span></h1>
          <p className="hero-lead">Morteros, adhesivos, estucos, pinturas e impermeabilizantes con calidad comprobada y respaldo técnico en cada obra.</p>
          <div className="hero-actions">
            <Link className="btn btn-red" href="/#productos" data-magnetic><span className="btn-label">Ver productos</span><span className="btn-icon" aria-hidden="true"><Arrow /></span></Link>
            <Link className="btn btn-ghost" href="/#calculadora" data-magnetic><span className="btn-label">Calcular material</span><span className="btn-icon" aria-hidden="true"><Arrow /></span></Link>
          </div>
        </div>

        <div className="hero-foot" aria-hidden="true">
          <span className="scroll-cue"><i />Desliza</span>
          <span className="hero-lines">{lines.map(l => <b key={l.label}>{l.label.toLowerCase()}</b>)}</span>
        </div>

        <div className="manifesto">
          <p className="mf-label"><i />Calidad que se ve · Respaldo que perdura</p>
          <p className="mf-text">{manifesto.map((w, i) => <span key={i} className="mf-word">{w} </span>)}</p>
        </div>
      </div>
    </section>
  );
}
