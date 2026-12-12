import { cn } from "cn";

import { OrbitArtwork } from "./OrbitArtwork";
import type { BackgroundEffect, BackgroundImage } from "./styles";
import { layerBase } from "./styles";

/** Light and texture drawn by theme `effect-recipes.css`, keyed on `data-background-effect`. */
export function EffectLayer({ effect }: { effect: BackgroundEffect }) {
  return (
    <div
      aria-hidden="true"
      className={cn(layerBase)}
      data-background-effect={effect}
      data-layer="effect"
    >
      {effect === "milky-way" ? <OrbitArtwork /> : null}
      {effect === "login-orbit" ? <LoginOrbitArtwork /> : null}
    </div>
  );
}

/** Two orbit rings on the left, as drawn in the Figma login-orbit effect. */
function LoginOrbitArtwork() {
  return (
    <svg fill="none" focusable="false" preserveAspectRatio="xMinYMid meet" viewBox="0 0 720 360">
      <g stroke="currentColor">
        <ellipse cx="224" cy="180" opacity=".11" rx="204" ry="162" strokeWidth="13" />
        <ellipse cx="224" cy="180" opacity=".2" rx="172" ry="137" />
      </g>
    </svg>
  );
}

/** Monochrome SVG artwork drawn by theme `effect-recipes.css`, keyed on `data-background-image`. */
export function ImageLayer({ image }: { image: BackgroundImage }) {
  return (
    <div
      aria-hidden="true"
      className={cn(layerBase)}
      data-background-image={image}
      data-layer="image"
    />
  );
}
