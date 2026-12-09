/** The shared noise filter; render once per page. */
export const GrainFilter = () => (
  <svg aria-hidden="true" width="0" height="0" style={{ position: "absolute" }}>
    <filter id="grain">
      <feTurbulence type="fractalNoise" baseFrequency=".85" numOctaves={3} stitchTiles="stitch" />
      <feColorMatrix type="saturate" values="0" />
    </filter>
  </svg>
);

/** A grain layer inside a card. The card needs `isolation: isolate`. */
export const Grain = () => (
  <svg aria-hidden="true" className="grain">
    <rect width="100%" height="100%" filter="url(#grain)" />
  </svg>
);
