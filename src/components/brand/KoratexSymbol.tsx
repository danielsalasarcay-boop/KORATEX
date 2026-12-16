import type { CSSProperties } from "react";

// Vector version of the KORATEX symbol: notched trowel, comb strokes and the K flag.
// Each part has its own class so it can be animated (loader, hero, footer).
type Pt = [number, number];
const lerp = (a: Pt, b: Pt, t: number): Pt => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
const r1 = (n: number) => Math.round(n * 10) / 10;

const N = 13;
const rootA: Pt = [168, 318], rootB: Pt = [446, 572];
const tipA: Pt = [552, 46], tipB: Pt = [826, 322];

const bars = Array.from({ length: N }, (_, i) => {
  const t = i / (N - 1);
  const s = lerp(rootA, rootB, t), e = lerp(tipA, tipB, t), m = lerp(s, e, 0.5);
  const dx = e[0] - s[0], dy = e[1] - s[1], len = Math.hypot(dx, dy);
  const c: Pt = [m[0] + (dy / len) * 14, m[1] - (dx / len) * 14];
  return {
    d: `M${r1(s[0])} ${r1(s[1])}Q${r1(c[0])} ${r1(c[1])} ${r1(e[0])} ${r1(e[1])}`,
    notch: `translate(${r1(s[0] + (dx / len) * 4)} ${r1(s[1] + (dy / len) * 4)}) rotate(${r1((Math.atan2(dy, dx) * 180) / Math.PI)})`,
  };
});

const scallop = (x0: number, x1: number, y: number, n: number, r: number) => {
  const w = (x1 - x0) / n;
  return Array.from({ length: n }, (_, i) => `A${r1(Math.abs(w) / 2)} ${r} 0 0 1 ${r1(x0 + w * (i + 1))} ${y}`).join("");
};

const diamond = (() => {
  const pts: Pt[] = [[146, 26], [214, 98], [146, 170], [78, 98]];
  let d = `M${pts[0][0]} ${pts[0][1]}`;
  for (let i = 0; i < 4; i++) {
    const p = pts[i], q = pts[(i + 1) % 4];
    const ex = q[0] - p[0], ey = q[1] - p[1], el = Math.hypot(ex, ey);
    const ox = (ey / el) * 16, oy = (-ex / el) * 16;
    const m: Pt = [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2];
    d += `Q${r1(p[0] + ex * 0.25 + ox)} ${r1(p[1] + ey * 0.25 + oy)} ${r1(m[0])} ${r1(m[1])}Q${r1(p[0] + ex * 0.75 + ox)} ${r1(p[1] + ey * 0.75 + oy)} ${q[0]} ${q[1]}`;
  }
  return d + "Z";
})();

export function KoratexSymbol({ className, title = "KORATEX", decorative = false, idPrefix = "k" }: { className?: string; title?: string; decorative?: boolean; idPrefix?: string }) {
  const grad = `${idPrefix}-bar`;
  return (
    <svg className={className} viewBox="-20 30 870 690" role={decorative ? undefined : "img"} aria-hidden={decorative || undefined} aria-label={decorative ? undefined : title}>
      <defs>
        <linearGradient id={grad} gradientUnits="userSpaceOnUse" x1="300" y1="460" x2="700" y2="160">
          <stop offset="0" stopColor="#d4d4d2" />
          <stop offset=".55" stopColor="#8a8b88" />
          <stop offset="1" stopColor="#2b2b2b" />
        </linearGradient>
      </defs>
      <g className="k-comb" fill="none" stroke={`url(#${grad})`} strokeWidth="23" strokeLinecap="round">
        {bars.map((b, i) => <path key={i} className="k-bar" pathLength={1} style={{ "--i": i } as CSSProperties} d={b.d} />)}
      </g>
      <path className="k-plate" fill="#1E6B3A" d="M160 306L452 590L340 700L22 424Z" />
      <g className="k-notch" fill="none" stroke="#fff" strokeWidth="3">
        {bars.map((b, i) => <rect key={i} x="-7" y="-5" width="16" height="10" rx="5" transform={b.notch} />)}
      </g>
      <path className="k-slot" fill="#fff" transform="translate(152 436) rotate(42.5)" d="M14 -5Q120 -30 226 -5A12 12 0 1 1 226 5Q120 30 14 5A12 12 0 1 1 14 -5Z" />
      <g className="k-flag" transform="translate(318 198) rotate(5)">
        <rect width="292" height="196" fill="#fff" />
        <path fill="#1E6B3A" d="M0 104H150V196H0Z" />
        <path fill="#1E1E1E" d={`M0 0H150V96${scallop(150, 0, 96, 4, 9)}Z`} />
        <path fill="#EF3E2D" d={`M150 0H292V112${scallop(292, 150, 112, 4, 9)}Z`} />
        <path fill="#fff" stroke="#c4c4c4" strokeWidth="1.5" d={diamond} />
        <text x="146" y="126" textAnchor="middle" fontFamily="Georgia, 'Times New Roman', serif" fontWeight="700" fontSize="64" fill="#EF3E2D">K</text>
        <rect width="292" height="196" fill="none" stroke="#bdbdbd" strokeWidth="1" />
      </g>
    </svg>
  );
}
