import type { ComponentProps, ReactNode } from "react";

import type { CardVariants } from "./styles";

export type CardType = NonNullable<CardVariants["type"]>;
export type CardLayout = NonNullable<CardVariants["layout"]>;

export type CardAppearance = "default" | "header" | "muted" | "none" | "subtle";
export type CardAccent = "off" | "top" | "right" | "bottom" | "left";
export type CardPattern = "off" | "dots" | "grid";
export type CardBackdrop = "none" | "accent";
export type CardSpotlight = "none" | "accent" | "primary";
export type CardHoverEffect = "none" | "glow" | "tilt" | "glow-and-tilt";
export type CardMotion = "none" | "pulse" | "entrance" | "fade-in" | "float";

export type CardProps = Omit<ComponentProps<"article">, "title"> & {
  /** Surface treatment. Matches the Figma `Type` property. */
  type?: CardType;
  /** Figma `appearance`: overrides the surface colour and border. */
  appearance?: CardAppearance;
  /** Figma `Accent` (`position`): a bar on one edge. */
  accent?: CardAccent;
  /** Figma `pattern`: a dot or grid texture. */
  pattern?: CardPattern;
  /** Figma `backdrop`: a tinted wash behind the content. */
  backdrop?: CardBackdrop;
  /** Figma `spotlight`: a radial glow from the top edge. */
  spotlight?: CardSpotlight;
  /** Figma `Hover effect`: glow, tilt or both, on hover and keyboard focus. */
  hoverEffect?: CardHoverEffect;
  /** Figma `Animation`: a src/motion preset on mount. */
  motion?: CardMotion;
  /** Stack adds padding and gap; plain leaves the content unpadded. */
  layout?: CardLayout;
  title?: ReactNode;
  description?: ReactNode;
  /** Set false to hide the description (Figma `Show description`). */
  showDescription?: boolean;
  /** Set false to hide the body (Figma `Show body`). */
  showBody?: boolean;
  children?: ReactNode;
};
