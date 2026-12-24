import "./background.css";

import type { ReactNode } from "react";

import { LoginOrbitArtwork } from "../../icons";
import { layerBase } from "../../layout/background/styles";
import type { BackgroundEffect, BackgroundImage } from "../../layout/background/types";
import { cn } from "../../styles/cn";
import { FoldEffect } from "./effects/FoldEffect";
import { HaloEffect } from "./effects/HaloEffect";
import { Orbit } from "./effects/Orbit";
import { OrbitArtwork } from "./effects/OrbitArtwork";

/** Light and texture drawn by theme `effects/backgrounds.css`, keyed on `data-background-effect`. */
export function EffectLayer({
  as: Element = "div",
  effect,
  orbitIcon,
}: {
  as?: "div" | "span";
  effect: BackgroundEffect;
  orbitIcon?: ReactNode;
}) {
  return (
    <Element
      aria-hidden="true"
      className={cn(layerBase)}
      data-background-effect={effect}
      data-layer="effect"
    >
      {effect === "milky-way" ? <OrbitArtwork /> : null}
      {effect === "login-orbit" ? <LoginOrbitArtwork /> : null}
      {effect === "halo" ? <HaloEffect /> : null}
      {effect === "fold" ? <FoldEffect /> : null}
      {effect === "home-orbit" ? (
        <Orbit
          className="absolute top-[53.5%] right-[6.6%] w-[35.4%] max-w-[510px] -translate-y-1/2 max-[767px]:top-auto max-[767px]:right-6 max-[767px]:bottom-6 max-[767px]:left-6 max-[767px]:mx-auto max-[767px]:w-auto max-[767px]:translate-y-0"
          variant="rings"
        />
      ) : null}
      {effect === "orbit" ? <Orbit variant="page" /> : null}
      {effect === "orbit-beam" ? <Orbit icon={orbitIcon} variant="beam" /> : null}
    </Element>
  );
}

/** Monochrome SVG artwork drawn by theme `effects/backgrounds.css`, keyed on `data-background-image`. */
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
