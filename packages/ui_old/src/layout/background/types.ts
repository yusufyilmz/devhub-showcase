import type * as React from "react";

import type { VariantProps } from "class-variance-authority";

import type { backgroundOverlays, backgroundPatterns, backgroundVariants } from "./styles";

type BackgroundLength = number | string;

interface BackgroundLayer {
  display?: boolean;
  opacity?: number;
}

interface PatternLayer extends BackgroundLayer {
  color?: string;
}

interface GradientLayer extends BackgroundLayer {
  angle?: number;
  colorEnd?: string;
  colorStart?: string;
  height?: BackgroundLength;
  type?: "radial" | "linear";
  width?: BackgroundLength;
  x?: BackgroundLength;
  y?: BackgroundLength;
}

interface DotsLayer extends PatternLayer {
  radius?: BackgroundLength;
  size?: BackgroundLength;
}

interface GridLayer extends PatternLayer {
  height?: BackgroundLength;
  thickness?: BackgroundLength;
  width?: BackgroundLength;
}

interface LinesLayer extends PatternLayer {
  angle?: number;
  size?: BackgroundLength;
  thickness?: BackgroundLength;
}

interface BackgroundMask {
  cursor?: boolean;
  radius?: BackgroundLength;
  x?: BackgroundLength;
  y?: BackgroundLength;
}

type BackgroundVariants = VariantProps<typeof backgroundVariants>;

export interface BackgroundProps
  extends React.ComponentProps<"div">,
    Omit<BackgroundVariants, "gradient"> {
  children?: React.ReactNode;
  dots?: DotsLayer;
  effect?: "aurora" | "mesh" | "orbs" | "grid" | "spotlight" | "waves" | "grain" | "milky-way";
  gradient?: BackgroundVariants["gradient"] | GradientLayer;
  grid?: GridLayer;
  image?: BackgroundImage;
  lines?: LinesLayer;
  mask?: BackgroundMask;
  overlay?: keyof typeof backgroundOverlays | null;
  pattern?: keyof typeof backgroundPatterns | null;
}

export type BackgroundImage =
  | "topo"
  | "constellation"
  | "triangles"
  | "circuit"
  | "rings"
  | "blobs";
