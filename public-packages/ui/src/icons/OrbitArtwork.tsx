import { useId } from "react";

/** Decorative orbit artwork for the milky-way background effect. */
export function OrbitArtwork({ className }: { className?: string }) {
  const id = useId();
  const outline = `${id}-outline`;
  const node = `${id}-node`;
  return (
    <svg className={className} fill="none" focusable="false" viewBox="0 0 1000 328">
      <defs>
        <linearGradient
          gradientUnits="userSpaceOnUse"
          id={outline}
          x1="95"
          x2="909"
          y1="248"
          y2="81"
        >
          <stop stopColor="currentColor" stopOpacity="0.04" />
          <stop offset="0.48" stopColor="currentColor" stopOpacity="0.26" />
          <stop offset="1" stopColor="currentColor" stopOpacity="0.06" />
        </linearGradient>
        <radialGradient id={node}>
          <stop stopColor="currentColor" stopOpacity="0.34" />
          <stop offset="1" stopColor="currentColor" stopOpacity="0" />
        </radialGradient>
      </defs>
      <g transform="rotate(-12 500 164)">
        <g stroke={`url(#${outline})`}>
          <ellipse cx="500" cy="164" opacity=".66" rx="428" ry="105" />
          <ellipse cx="500" cy="164" opacity=".85" rx="345" ry="81" />
          <ellipse cx="500" cy="164" rx="262" ry="58" />
        </g>
        <g fill={`url(#${node})`}>
          <circle cx="155" cy="164" r="13" />
          <circle cx="762" cy="164" r="14" />
          <circle cx="901" cy="201" r="11" />
        </g>
        <g fill="currentColor">
          <circle cx="155" cy="164" opacity=".76" r="2.5" />
          <circle cx="762" cy="164" opacity=".9" r="3" />
          <circle cx="901" cy="201" opacity=".51" r="2" />
        </g>
      </g>
    </svg>
  );
}
