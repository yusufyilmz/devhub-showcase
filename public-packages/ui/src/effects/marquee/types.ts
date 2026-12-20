import type { ComponentProps, ReactNode } from "react";

import type { BackgroundProps } from "../../layout/background";

export type MarqueeProps = Omit<ComponentProps<"section">, "children"> &
  Pick<BackgroundProps, "surface" | "material" | "gradient" | "shadow"> & {
    /** Accessible name of the strip, also used in the button's default names. */
    label: string;
    /** The items. They are rendered twice for the seamless loop, so give them no ids. */
    children: ReactNode;
    /** Convenience preset. Explicit shared appearance props override its defaults.
     * As in Background, a material paints its own surface rather than the solid fill.
     */
    variant?: "plain" | "tinted" | "ribbon";
    /** Physical direction of travel, independent of the page's text direction. */
    direction?: "left" | "right";
    /** Soften items entering and leaving the strip. Off by default for plain content. */
    fadeEdges?: boolean;
    /** Seconds for one full loop. Default: the theme's `--marquee-duration` (18s). */
    duration?: number;
    pauseLabel?: string;
    playLabel?: string;
  };
