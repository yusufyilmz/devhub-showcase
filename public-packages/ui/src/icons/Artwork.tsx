/** Decorative drawings, not glyphs. */

/** A two-tone mountain ridge. Pass Tailwind fill classes for the ridge and the sky. */
export function RidgeArtwork({ fill, sky }: { fill: string; sky: string }) {
  return (
    <svg
      aria-hidden="true"
      className="block size-full"
      preserveAspectRatio="none"
      viewBox="0 0 100 60"
    >
      <rect className={sky} height="60" width="100" />
      <path className={fill} d="M0 60 L20 20 L36 36 L60 22 L100 46 L100 60 Z" />
    </svg>
  );
}

/** A short, wide mountain range for card media. */
export function RangeArtwork() {
  return (
    <svg
      aria-hidden="true"
      className="block h-40 w-full"
      preserveAspectRatio="none"
      viewBox="0 0 100 40"
    >
      <rect className="fill-muted" height="40" width="100" />
      <path className="fill-primary/60" d="M0 40 L30 8 L50 26 L70 14 L100 32 L100 40 Z" />
    </svg>
  );
}

/** Two orbit rings on the left, as drawn in the Figma login-orbit effect. */
export function LoginOrbitArtwork() {
  return (
    <svg fill="none" focusable="false" preserveAspectRatio="xMinYMid meet" viewBox="0 0 720 360">
      <g stroke="currentColor">
        <ellipse cx="224" cy="180" opacity=".11" rx="204" ry="162" strokeWidth="13" />
        <ellipse cx="224" cy="180" opacity=".2" rx="172" ry="137" />
      </g>
    </svg>
  );
}

export function RosetteArtwork({ className }: { className?: string }) {
  return (
    <svg aria-hidden className={className} fill="none" stroke="currentColor" viewBox="0 0 160 160">
      {Array.from({ length: 24 }, (_, i) => i * 7.5).map((angle) => (
        <ellipse cx="80" cy="80" key={angle} rx="76" ry="32" transform={`rotate(${angle} 80 80)`} />
      ))}
    </svg>
  );
}

const printRotations = Array.from({ length: 54 }, (_, step) => (step * 180) / 54);

export function PrintArtwork({ className }: { className?: string }) {
  return (
    <svg aria-hidden="true" className={className} viewBox="0 0 420 340">
      {printRotations.map((angle) => (
        <ellipse
          cx={210 + 54 * Math.cos((angle * Math.PI) / 90)}
          cy={170 + 26 * Math.sin((angle * Math.PI) / 90)}
          fill="none"
          key={angle}
          rx="143"
          ry="78"
          stroke="currentColor"
          strokeWidth="1.65"
          transform={`rotate(${angle} 210 170)`}
        />
      ))}
    </svg>
  );
}
