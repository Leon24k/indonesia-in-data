/**
 * Kurva guilloche: geometri parametrik deterministik (SVG murni, tanpa aset).
 * Cincin berlapis ala cetakan keamanan, superposisi gelombang sinus radial.
 */
interface Ring {
  R: number;
  a: number;
  k: number;
  phase: number;
  op: number;
}

const DEFAULT_RINGS: Ring[] = [
  { R: 340, a: 14, k: 18, phase: 0, op: 0.11 },
  { R: 340, a: 14, k: 18, phase: Math.PI / 18, op: 0.11 },
  { R: 300, a: 22, k: 12, phase: 0.4, op: 0.08 },
  { R: 258, a: 10, k: 26, phase: 1.2, op: 0.07 },
  { R: 380, a: 8, k: 34, phase: 2.1, op: 0.05 },
  { R: 220, a: 18, k: 9, phase: 0.9, op: 0.06 },
];

function ringPath(r: Ring, steps = 720): string {
  const pts: string[] = [];
  for (let i = 0; i <= steps; i++) {
    const t = (i / steps) * Math.PI * 2;
    const rad = r.R + r.a * Math.sin(r.k * t + r.phase);
    const x = 400 + rad * Math.cos(t);
    const y = 400 + rad * Math.sin(t);
    pts.push(`${i === 0 ? "M" : "L"}${x.toFixed(1)} ${y.toFixed(1)}`);
  }
  return pts.join(" ");
}

export function GuillocheRosette({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 800 800" className={className} aria-hidden="true">
      {DEFAULT_RINGS.map((r, i) => (
        <path
          key={i}
          d={ringPath(r)}
          fill="none"
          style={{ stroke: "rgb(var(--c-ink))" }}
          strokeWidth={0.7}
          opacity={r.op}
        />
      ))}
    </svg>
  );
}

/** Pita guilloche horizontal untuk tepi pelat. */
export function GuillocheBand({ className = "" }: { className?: string }) {
  const waves = [
    { A: 9, k: 46, phase: 0, op: 0.35 },
    { A: 9, k: 46, phase: Math.PI / 2, op: 0.35 },
    { A: 6, k: 92, phase: 0.7, op: 0.22 },
  ];
  const W = 1200;
  const H = 26;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className={className} preserveAspectRatio="none" aria-hidden="true">
      {waves.map((w, i) => {
        const pts: string[] = [];
        for (let x = 0; x <= W; x += 4) {
          const y = H / 2 + w.A * Math.sin((x / W) * Math.PI * 2 * w.k + w.phase);
          pts.push(`${x === 0 ? "M" : "L"}${x} ${y.toFixed(1)}`);
        }
        return <path key={i} d={pts.join(" ")} fill="none" style={{ stroke: "rgb(var(--c-vault))" }} strokeWidth={0.8} opacity={w.op} />;
      })}
    </svg>
  );
}
