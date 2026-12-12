import type { ComponentProps, ReactNode } from "react";

export type MarqueeProps = Omit<ComponentProps<"section">, "children"> & {
  /** Accessible name of the strip, also used in the button's default names. */
  label: string;
  /** The items. They are rendered twice for the seamless loop, so give them no ids. */
  children: ReactNode;
  /** Seconds for one full loop. Default: the theme's `--marquee-duration` (18s). */
  duration?: number;
  pauseLabel?: string;
  playLabel?: string;
};
