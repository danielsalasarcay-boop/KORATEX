"use client";

import { useEffect } from "react";
import Lenis from "lenis";

// Site-wide motion layer:
// - Lenis smooth scrolling on precise pointers (touch keeps native scrolling)
// - in-page anchors scroll smoothly below the floating header
// - .reveal elements fade up when they enter the viewport (also ones added later)
// - [data-magnetic] buttons follow the cursor; .btn gets a ripple on press
export function SiteFX() {
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fine = window.matchMedia("(pointer: fine)").matches;
    const root = document.documentElement;
    root.classList.add("js");

    let lenis: Lenis | null = null;
    let raf = 0;
    if (!reduce && fine) {
      lenis = new Lenis({ duration: 1.1, smoothWheel: true });
      const loop = (t: number) => { lenis?.raf(t); raf = requestAnimationFrame(loop); };
      raf = requestAnimationFrame(loop);
    }

    const headerOffset = () => (window.innerWidth < 900 ? 76 : 96);
    const goTo = (hash: string, smooth = true) => {
      if (hash === "#top" || hash === "#inicio" || hash === "#") {
        if (lenis) lenis.scrollTo(0); else window.scrollTo({ top: 0, behavior: smooth && !reduce ? "smooth" : "auto" });
        return true;
      }
      const el = document.getElementById(decodeURIComponent(hash.slice(1)));
      if (!el) return false;
      if (lenis) lenis.scrollTo(el, { offset: -headerOffset() });
      else window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - headerOffset(), behavior: smooth && !reduce ? "smooth" : "auto" });
      return true;
    };
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as HTMLElement).closest<HTMLAnchorElement>("a[href*='#']");
      if (!a || a.target === "_blank") return;
      const url = new URL(a.href, location.href);
      if (url.pathname !== location.pathname || !url.hash) return;
      if (goTo(url.hash)) { e.preventDefault(); history.pushState(null, "", url.hash === "#top" ? location.pathname : url.hash); }
    };
    document.addEventListener("click", onClick);
    if (location.hash) window.setTimeout(() => goTo(location.hash, false), 60);

    // reveal on scroll
    const io = new IntersectionObserver(entries => {
      entries.forEach(en => { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    const watch = (node: ParentNode) => node.querySelectorAll?.(".reveal:not(.in)").forEach(el => io.observe(el));
    watch(document);
    const mo = new MutationObserver(list => list.forEach(m => m.addedNodes.forEach(n => {
      if (n instanceof HTMLElement) { if (n.matches(".reveal:not(.in)")) io.observe(n); watch(n); }
    })));
    mo.observe(document.body, { childList: true, subtree: true });

    // magnetic buttons
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const el = (e.target as HTMLElement).closest<HTMLElement>("[data-magnetic]");
      document.querySelectorAll<HTMLElement>("[data-magnetic].is-mag").forEach(b => { if (b !== el) { b.classList.remove("is-mag"); b.style.transform = ""; } });
      if (!el) return;
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left - r.width / 2) * 0.22, y = (e.clientY - r.top - r.height / 2) * 0.32;
      el.classList.add("is-mag");
      el.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)`;
      el.style.setProperty("--mx", `${e.clientX - r.left}px`);
      el.style.setProperty("--my", `${e.clientY - r.top}px`);
    };
    if (fine && !reduce) document.addEventListener("pointermove", onMove, { passive: true });

    // ripple
    const onDown = (e: PointerEvent) => {
      const el = (e.target as HTMLElement).closest<HTMLElement>(".btn, .chips button, .seg button, .calc-products button, .qform-chips button");
      if (!el || reduce) return;
      const r = el.getBoundingClientRect();
      const s = document.createElement("span");
      s.className = "ripple";
      const size = Math.max(r.width, r.height) * 2.2;
      s.style.cssText = `width:${size}px;height:${size}px;left:${e.clientX - r.left - size / 2}px;top:${e.clientY - r.top - size / 2}px`;
      el.appendChild(s);
      window.setTimeout(() => s.remove(), 650);
    };
    document.addEventListener("pointerdown", onDown, { passive: true });

    return () => {
      cancelAnimationFrame(raf); lenis?.destroy();
      document.removeEventListener("click", onClick);
      document.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerdown", onDown);
      io.disconnect(); mo.disconnect();
    };
  }, []);
  return null;
}
