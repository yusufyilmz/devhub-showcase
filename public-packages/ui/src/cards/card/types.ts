import type { ComponentProps, ReactNode } from "react";

import type { SurfaceEffectProps } from "../../effects/surface/types";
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

export type CardProps = Omit<ComponentProps<"article">, "title"> &
  SurfaceEffectProps & {
    /** Surface treatment. Matches the Figma `Type` property. */
    type?: CardType;
    /** Figma `appearance`: overrides the surface colour and border. */
    appearance?: CardAppearance;
    /** Figma `Accent` (`position`): a bar on one edge. */
    accent?: CardAccent;
    /** Replaces the accent bar's primary, secondary and accent gradient. */
    accentGradient?: string;
    /** Accent bar thickness in pixels. Default 4. */
    accentSize?: number;
    /** Figma `pattern`: a dot or grid texture. */
    pattern?: CardPattern;
    /** Figma `backdrop`: a tinted wash behind the content. */
    backdrop?: CardBackdrop;
    /** A thin accent arc that circles the border, as on the studio feature and project cards. */
    shimmer?: boolean;
    /** Figma `spotlight`: a pointer-following tint on fine-pointer hover. */
    spotlight?: CardSpotlight;
    /** Figma `Hover effect`: glow, tilt or both, on hover and keyboard focus. */
    hoverEffect?: CardHoverEffect;
    /** Figma `Animation`: a src/motion preset on mount. */
    motion?: CardMotion;
    /** Opt in to lift and focus styling for actionable cards. The default is static. */
    interaction?: "lift" | "static";
    /** Delay before the entrance or fade motion, in milliseconds. */
    motionDelay?: number;
    /** Give the card's surface to one caller-owned element, such as a link. */
    asChild?: boolean;
    /** Let content such as a popover spill past a decorated card. */
    allowOverflow?: boolean;
    fullWidth?: boolean;
    /** Stack adds padding and gap; plain leaves content unpadded. Custom places children directly on the surface. */
    layout?: CardLayout;
    title?: ReactNode;
    description?: ReactNode;
    /** Set false to hide the description (Figma `Show description`). */
    showDescription?: boolean;
    /** Set false to hide the body (Figma `Show body`). */
    showBody?: boolean;
    children?: ReactNode;
  };
