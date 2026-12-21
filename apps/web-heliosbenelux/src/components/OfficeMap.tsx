/**
 * A small drawn map of where the office sits: Nieuwegein just south of Utrecht, between the A2, A12 and
 * A27, with the Lek and the Amsterdam-Rijnkanaal. Schematic, not to scale; decorative (aria-hidden),
 * the caption and the address beside it carry the information. The pin pulses and a dashed route
 * runs in from Utrecht; both stop under prefers-reduced-motion.
 */
export function OfficeMap({ caption, place }: { caption: string; place: string }) {
  return (
    <figure className="office-map">
      <svg className="office-map__svg" viewBox="0 0 400 210" aria-hidden="true">
        <defs>
          <pattern id="office-map-grid" width="20" height="20" patternUnits="userSpaceOnUse">
            <path d="M20 0H0V20" className="om-grid" />
          </pattern>
        </defs>
        <rect width="400" height="210" fill="url(#office-map-grid)" />

        {/* Water: the Lek along the south, the canal cutting north-west to south-east */}
        <path className="om-river" d="M-10 186C60 170 120 196 200 182S330 162 410 178" />
        <path className="om-canal" d="M120 -10C150 60 190 110 232 150S290 196 300 220" />

        {/* Motorways */}
        <path className="om-road" d="M-10 64C90 58 190 70 410 56" />
        <path className="om-road" d="M78 -10C84 60 74 130 88 220" />
        <path className="om-road" d="M318 -10C306 70 326 140 312 220" />
        <g className="om-shield">
          <rect x="22" y="48" width="30" height="16" rx="4" />
          <text x="37" y="60">A12</text>
        </g>
        <g className="om-shield">
          <rect x="66" y="142" width="26" height="16" rx="4" />
          <text x="79" y="154">A2</text>
        </g>
        <g className="om-shield">
          <rect x="324" y="122" width="30" height="16" rx="4" />
          <text x="339" y="134">A27</text>
        </g>

        {/* Utrecht, and the route down to the office */}
        <circle className="om-city" cx="200" cy="30" r="6" />
        <text className="om-label" x="212" y="35">
          Utrecht
        </text>
        <path className="om-route" d="M200 36C206 70 186 96 196 128" />

        {/* The office */}
        <circle className="om-pulse" cx="198" cy="134" r="10" />
        <circle className="om-pulse om-pulse--late" cx="198" cy="134" r="10" />
        <path className="om-pin" d="M198 148c-9-10-15-17-15-25a15 15 0 0 1 30 0c0 8-6 15-15 25z" />
        <circle className="om-pin__dot" cx="198" cy="123" r="5" />
        <text className="om-label om-label--strong" x="218" y="128">
          {place}
        </text>
      </svg>
      <figcaption className="office-map__caption">{caption}</figcaption>
    </figure>
  );
}
