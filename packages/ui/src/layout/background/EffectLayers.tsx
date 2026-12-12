import "./background.css";

import { cn } from "cn";

import { LoginOrbitArtwork } from "../../icons/artwork";
import { OrbitArtwork } from "./OrbitArtwork";
import { layerBase } from "./styles";
import type { BackgroundEffect, BackgroundImage } from "./types";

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
