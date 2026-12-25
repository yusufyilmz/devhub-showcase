import type { ComponentProps, ReactNode } from "react";

import type { HeroSurfaceOptions } from "../hero-surface";

export type HeroBlockProps = Omit<ComponentProps<"section">, "title"> & {
  title: ReactNode;
  /** Typed out one after another on a second line of the title, with a pause control. */
  phrases?: readonly string[];
  /** Names of the pause control. */
  phraseLabels?: { play: string; pause: string };
  headingId: string;
  headingLevel?: "h1" | "h2";
  eyebrow?: ReactNode;
  description?: ReactNode;
  actions?: ReactNode;
  notes?: ReactNode;
  visual?: ReactNode;
  /** Centered and cinematic layouts always center their copy. `hero-orbit` ignores it. */
  alignment?: "left" | "center" | "right";
  /**
   * `hero-orbit` is a full-height marketing opening on an aurora backdrop, with orbit rings
   * unless `visual` is given. `className` then styles the full-width backdrop.
   */
  layout?: "hero-centered" | "hero-cover" | "hero-cinematic" | "hero-orbit";
  /** What lights the `hero-orbit` layout. Other layouts ignore it. */
  light?: "aurora" | "fold";
  /** Media behind the cinematic layout. Other layouts ignore it. */
  background?: Pick<HeroSurfaceOptions, "media" | "labels" | "autoPlay">;
};
