"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const chapters = [
  { tag: "01 / LA BASE", title: "Todo empieza" },
  { tag: "02 / LA MEZCLA", title: "Cada capa cuenta" },
  { tag: "03 / EL ACABADO", title: "El resultado se nota" },
];

export function BuildReveal() {
  const scene = useRef<HTMLElement>(null);
  const [chapter, setChapter] = useState(0);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const root = scene.current;
    if (!root) return;

    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const context = gsap.context(() => {
      if (media.matches) {
        root.style.setProperty("--reveal-progress", "1");
        setChapter(2);
        return;
      }
      const progress = { value: 0 };
      gsap.to(progress, {
        value: 1,
        ease: "none",
        onUpdate: () => {
          const value = progress.value;
          root.style.setProperty("--reveal-progress", value.toFixed(3));
          const next = Math.min(2, Math.floor(value * 3));
          setChapter((current) => current === next ? current : next);
        },
        scrollTrigger: {
          trigger: root,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.8,
        },
      });
      gsap.fromTo(
        ".build-drawing",
        { opacity: 0.9, scale: 1.015, transformOrigin: "50% 50%" },
        {
          opacity: 0.08,
          scale: 1,
          ease: "none",
          scrollTrigger: {
            trigger: root,
            start: "top top",
            end: "bottom bottom",
            scrub: 0.8,
          },
        },
      );
    }, root);

    return () => context.revert();
  }, []);

  return (
    <section className="build-reveal" id="inicio" ref={scene} aria-labelledby="hero-title">
      <div className="build-sticky">
        <Image className="build-photo" src="/img/obra/hero-koratex.webp" alt="Maestro aplicando mortero a una pared de ladrillo" fill priority sizes="100vw" />
        <div className="build-scrim" />
        <svg className="build-drawing" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <path d="M724 157h390v440H724zM724 267h390M724 377h390M724 487h390M821 157v440M918 157v440M1015 157v440" />
          <path d="M692 631h450M692 647h450M1147 157v490M1159 157v490M690 157v490M677 157v490" />
          <path d="M1190 235h80m-40-40v80M1190 502h80m-40-40v80" />
          <circle cx="918" cy="377" r="221" />
        </svg>
        <div className="build-grain" />
        <header className="build-caption"><span>KORATEX <i>✳</i></span><span>MATERIALES PARA CONSTRUIR MEJOR</span></header>
        <div className="build-copy">
          <p className="build-kicker"><span>{chapters[chapter].tag}</span><span>VENEZUELA · 2027</span></p>
          <h1 id="hero-title">La obra<br />se construye<br /><em>capa por capa.</em></h1>
          <p className="build-deck">El material correcto cambia cómo empieza tu obra y cómo se siente cuando termina.</p>
          <div className="build-actions"><Link className="button button-lime" href="#productos">Encuentra tu mezcla <span aria-hidden="true">↗</span></Link><Link className="build-secondary" href="#sistema">Mira cómo funciona <span aria-hidden="true">↓</span></Link></div>
        </div>
        <div className="build-product-note"><span className="build-note-line" /><span>ADHESIVO · ESTUCO · PROTECCIÓN</span><b>01—03</b></div>
        <div className="build-progress" aria-hidden="true"><span /></div>
        <div className="build-scroll-cue"><span>DESLIZA PARA VER CÓMO CAMBIA</span><b>↓</b></div>
      </div>
    </section>
  );
}
