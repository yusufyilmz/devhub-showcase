import type { ComponentProps, ReactNode } from "react";

import type { HeroSurfaceOptions } from "../hero-surface";

export type HeroBlockProps = Omit<ComponentProps<"section">, "title"> & {
  title: ReactNode;
  headingId: string;
  headingLevel?: "h1" | "h2";
  eyebrow?: ReactNode;
  description?: ReactNode;
  actions?: ReactNode;
  notes?: ReactNode;
  visual?: ReactNode;
  /** Centered and cinematic layouts always center their copy. */
  alignment?: "left" | "center" | "right";
  layout?: "hero-centered" | "hero-cover" | "hero-cinematic";
  /** Media behind the cinematic layout. Other layouts ignore it. */
  background?: Pick<HeroSurfaceOptions, "media" | "labels" | "autoPlay">;
};
