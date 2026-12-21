/**
 * Footer sketch: the hybrid model as a line drawing. Dutch canal houses, a bridge and a windmill
 * (the Dutch lead, in Nieuwegein) linked by a dotted flight path to a globe with three team points
 * (the remote team). Lines draw in when the footer scrolls into view; the windmill turns slowly, a few
 * windows glow and a light travels the path. Decorative (aria-hidden); still under reduced motion.
 */

type House = { w: number; h: number; t: "step" | "point" | "bell" | "neck" };

const BASE = 176;
const houses: House[] = [
  { w: 54, h: 78, t: "step" },
  { w: 46, h: 96, t: "bell" },
  { w: 58, h: 70, t: "point" },
  { w: 44, h: 104, t: "step" },
  { w: 52, h: 84, t: "neck" },
  { w: 60, h: 66, t: "point" },
  { w: 48, h: 92, t: "step" },
  { w: 56, h: 76, t: "bell" },
];

function gable(x: number, { w, h, t }: House): string {
  const top = BASE - h;
  const r = (n: number) => Math.round(n * 10) / 10;
  switch (t) {
    case "step": {
      const s = 10;
      return `M${x} ${BASE}V${top}H${r(x + w * 0.15)}V${top - s}H${r(x + w * 0.3)}V${top - 2 * s}H${r(x + w * 0.7)}V${top - s}H${r(x + w * 0.85)}V${top}H${x + w}V${BASE}`;
    }
    case "point":
      return `M${x} ${BASE}V${top}L${r(x + w / 2)} ${r(top - w * 0.5)}L${x + w} ${top}V${BASE}`;
    case "bell":
      return `M${x} ${BASE}V${top}C${x} ${r(top - w * 0.35)} ${r(x + w * 0.25)} ${r(top - w * 0.55)} ${r(x + w / 2)} ${r(top - w * 0.6)}C${r(x + w * 0.75)} ${r(top - w * 0.55)} ${x + w} ${r(top - w * 0.35)} ${x + w} ${top}V${BASE}`;
    case "neck":
      return `M${x} ${BASE}V${top}H${r(x + w * 0.25)}V${top - 18}L${r(x + w / 2)} ${top - 30}L${r(x + w * 0.75)} ${top - 18}V${top}H${x + w}V${BASE}`;
  }
}

export function FooterSketch({ placeLabel, teamLabel }: { placeLabel: string; teamLabel: string }) {
  let x = 24;
  const facades = houses.map((house, i) => {
    const hx = x;
    x += house.w + 4;
    const windows: { x: number; y: number; w: number; lit: boolean }[] = [];
    let row = 0;
    for (let y = BASE - house.h + 12; y < BASE - 32; y += 20, row++) {
      for (const col of [0.2, 0.58]) {
        windows.push({ x: hx + house.w * col, y, w: house.w * 0.22, lit: (i * 3 + row * 2 + (col > 0.5 ? 1 : 0)) % 7 === 0 });
      }
    }
    return { i, d: gable(hx, house), x: hx, w: house.w, windows };
  });
  const flight = "M712 92C820 4 940 14 1012 74";

  return (
    <svg className="footer-sketch" viewBox="0 0 1200 206" preserveAspectRatio="xMidYMax meet" data-reveal="" aria-hidden="true" focusable="false">
      {/* ground and water */}
      <path className="sk-line sk-faint" pathLength={1} d="M0 176H1200" />
      <path className="sk-water" d="M486 188h26M530 194h34M584 188h30M620 194h22" />

      {/* canal houses */}
      {facades.map((f) => (
        <g key={f.i} style={{ "--d": `${f.i * 0.12}s` } as React.CSSProperties}>
          <path className="sk-line" pathLength={1} d={f.d} />
          {f.windows.map((w, j) => (
            <rect key={j} className={w.lit ? "sk-window sk-window--lit" : "sk-window"} x={w.x} y={w.y} width={w.w} height={11} rx={1.5} style={{ "--j": j } as React.CSSProperties} />
          ))}
          <path className="sk-line" pathLength={1} d={`M${f.x + f.w * 0.4} ${BASE}V${BASE - 20}H${f.x + f.w * 0.6}V${BASE}`} />
        </g>
      ))}

      {/* bridge over the canal */}
      <g style={{ "--d": "1s" } as React.CSSProperties}>
        <path className="sk-line" pathLength={1} d="M486 148Q560 136 634 148" />
        <path className="sk-line" pathLength={1} d="M506 176Q560 140 614 176" />
        <path className="sk-line sk-faint" pathLength={1} d="M500 147V128M530 142V124M560 140V122M590 142V124M620 147V128M500 128Q560 116 620 128" />
      </g>

      {/* windmill */}
      <g style={{ "--d": "1.2s" } as React.CSSProperties}>
        <path className="sk-line" pathLength={1} d="M684 176L690 104H710L716 176" />
        <path className="sk-line" pathLength={1} d="M686 104L700 90L714 104" />
        <path className="sk-line" pathLength={1} d="M695 176V164A5 5 0 0 1 705 164V176" />
        <g className="sk-blades">
          {[0, 90, 180, 270].map((a) => (
            <path key={a} className="sk-blade" d="M700 98V44M696 90V48H704V90" transform={`rotate(${a} 700 98)`} />
          ))}
          <circle className="sk-hub" cx="700" cy="98" r="3" />
        </g>
      </g>

      {/* trees */}
      <g style={{ "--d": "1.4s" } as React.CSSProperties}>
        <path className="sk-line" pathLength={1} d="M770 176V160M770 160a14 14 0 1 1 0.1 0" />
        <path className="sk-line" pathLength={1} d="M806 176V156M806 156a18 18 0 1 1 0.1 0" />
      </g>

      {/* the link to the remote team */}
      <path className="sk-flight" d={flight} />
      <circle className="sk-traveller" r="4" style={{ offsetPath: `path("${flight}")` } as React.CSSProperties} />

      {/* globe with the team */}
      <g style={{ "--d": "1.6s" } as React.CSSProperties}>
        <circle className="sk-line" pathLength={1} cx="1060" cy="118" r="56" />
        <ellipse className="sk-line sk-faint" pathLength={1} cx="1060" cy="118" rx="22" ry="56" />
        <ellipse className="sk-line sk-faint" pathLength={1} cx="1060" cy="118" rx="44" ry="56" />
        <path className="sk-line sk-faint" pathLength={1} d="M1004 118H1116M1010 92H1110M1010 144H1110" />
      </g>
      <circle className="sk-dot sk-dot--coral" cx="1038" cy="100" r="5" />
      <circle className="sk-dot sk-dot--amber" cx="1084" cy="132" r="5" />
      <circle className="sk-dot sk-dot--blue" cx="1070" cy="84" r="5" />

      <text className="sk-label" x="240" y="200" textAnchor="middle">
        {placeLabel}
      </text>
      <text className="sk-label" x="1060" y="200" textAnchor="middle">
        {teamLabel}
      </text>
    </svg>
  );
}
