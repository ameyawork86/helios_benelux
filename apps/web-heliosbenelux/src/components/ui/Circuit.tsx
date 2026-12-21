/**
 * Circuit traces: the page's signature background (replaces the contour lines).
 *
 * Thin PCB-style traces, straight runs with 45-degree bends, route outward from a hub (behind the hero
 * card or photo) and end in small vias or run off the edge. Now and then a short pulse of light in the
 * logo colours travels out along a trace, like data leaving the hub for the team. Quiet by design:
 * hairline navy lines, a handful of slow pulses, nothing turning.
 *
 *   variant "page"     the partner band: traces route out from a hub, with pulses
 *   variant "ambient"  the fixed site backdrop: faint traces from two corners, no pulses, held still
 *
 * Paths are computed once (seeded, so server and client agree), hairlines keep their width at any size.
 * Decorative (aria-hidden); motion stops under prefers-reduced-motion.
 */

type Pt = [number, number];

/** Small seeded generator: same picture on every build. */
function rng(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

type Hub = { cx: number; cy: number; w: number; h: number; count: number; seed: number; pulses: number };

type Trace = { d: string; end?: Pt; start: Pt; pulse: boolean; i: number };

function traces({ cx, cy, w, h, count, seed, pulses }: Hub): Trace[] {
  const rand = rng(seed);
  const out: Trace[] = [];
  const f = (v: number) => Math.round(v);
  for (let i = 0; i < count; i++) {
    const a = (i / count) * Math.PI * 2 + (rand() - 0.5) * 0.35;
    const ca = Math.cos(a);
    const sa = Math.sin(a);
    const horizontal = Math.abs(ca) * h > Math.abs(sa) * w;
    const sx = Math.sign(ca) || 1;
    const sy = Math.sign(sa) || 1;
    // Leave the hub from its edge
    const start: Pt = horizontal ? [cx + sx * (w / 2), cy + sa * (h / 2) * 0.9] : [cx + ca * (w / 2) * 0.9, cy + sy * (h / 2)];
    const pts: Pt[] = [start];
    let [x, y] = start;
    const run1 = 30 + rand() * 120;
    const diag = 40 + rand() * 170;
    const short = rand() < 0.42; // short ones end on a via, long ones run just past the edge
    if (horizontal) {
      x += sx * run1;
      pts.push([x, y]);
      x += sx * diag;
      y += sy * diag * Math.min(1, Math.abs(sa) * 2.2 + 0.25);
      pts.push([x, y]);
      const run2 = short ? 60 + rand() * 220 : Math.max(120, (sx > 0 ? 1440 - x : x) + 30);
      x += sx * run2;
      pts.push([x, y]);
    } else {
      y += sy * run1;
      pts.push([x, y]);
      y += sy * diag;
      x += sx * diag * Math.min(1, Math.abs(ca) * 2.2 + 0.25);
      pts.push([x, y]);
      const run2 = short ? 60 + rand() * 220 : Math.max(120, (sy > 0 ? 900 - y : y) + 30);
      y += sy * run2;
      pts.push([x, y]);
    }
    const d = pts.map(([px, py], k) => `${k ? "L" : "M"}${f(px)} ${f(py)}`).join("");
    out.push({ d, start, end: short ? [f(x), f(y)] : undefined, pulse: false, i });
  }
  // Spread the pulses over the long traces, evenly round the hub
  const long = out.filter((t) => !t.end);
  const stepP = Math.max(1, Math.floor(long.length / pulses));
  long.forEach((t, k) => {
    if (k % stepP === 0) t.pulse = true;
  });
  return out;
}

const HUBS = {
  page: [{ cx: 1100, cy: 340, w: 480, h: 360, count: 24, seed: 11, pulses: 6 }],
  ambient: [
    { cx: 1500, cy: 960, w: 200, h: 200, count: 14, seed: 23, pulses: 0 },
    { cx: -60, cy: -60, w: 160, h: 160, count: 10, seed: 31, pulses: 0 },
  ],
} satisfies Record<string, Hub[]>;

const BUILT = Object.fromEntries(Object.entries(HUBS).map(([k, hubs]) => [k, hubs.flatMap(traces)])) as Record<keyof typeof HUBS, Trace[]>;

export function Circuit({ variant }: { variant: keyof typeof HUBS }) {
  const list = BUILT[variant];
  const gid = `circuit-pulse-${variant}`;
  let p = 0;
  return (
    <svg className={`circuit circuit--${variant}`} viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={gid} gradientUnits="userSpaceOnUse" x1="0" y1="900" x2="1440" y2="0">
          <stop offset="0" stopColor="#5e83c5" />
          <stop offset="0.55" stopColor="#f33e6e" />
          <stop offset="1" stopColor="#fdb440" />
        </linearGradient>
      </defs>
      <g className="circuit__traces">
        {list.map((t) => (
          <path key={t.i + t.d} d={t.d} pathLength={1} className="circuit__trace" style={{ "--i": t.i } as React.CSSProperties} />
        ))}
      </g>
      <g className="circuit__nodes">
        {list.map((t) => (
          <g key={`n${t.i}${t.d}`}>
            <rect className="circuit__pad" x={t.start[0] - 2.5} y={t.start[1] - 2.5} width="5" height="5" rx="1" />
            {t.end && <circle className="circuit__via" cx={t.end[0]} cy={t.end[1]} r="3.5" />}
          </g>
        ))}
      </g>
      {variant !== "ambient" && (
        <g className="circuit__pulses" stroke={`url(#${gid})`}>
          {list
            .filter((t) => t.pulse)
            .map((t) => (
              <path key={`p${t.i}`} d={t.d} pathLength={1} className="circuit__pulse" style={{ "--p": p++ } as React.CSSProperties} />
            ))}
        </g>
      )}
    </svg>
  );
}
