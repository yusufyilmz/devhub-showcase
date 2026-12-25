import type { ReactNode } from "react";

import type { HeadingTextEffect } from "../../typography/heading-styles";

export type SectionHeadingLevel = 1 | 2 | 3;

export type SectionHeadingVariant =
  | "standard"
  | "display-sm"
  | "display"
  | "display-lg"
  | "theme-accent"
  | "library"
  | "library-stat"
  | "landing";

export type SectionHeadingProps = {
  id: string;
  eyebrow?: ReactNode;
  title: ReactNode;
  description?: ReactNode;
  level: SectionHeadingLevel;
  variant?: SectionHeadingVariant;
  layout?: "standalone" | "responsive";
  accent?: ReactNode;
  /** `gradient` pans the theme gradient, `glint` sweeps a highlight: accent line, else the title. */
  textEffect?: HeadingTextEffect;
  actions?: ReactNode;
  stat?: { value: string; label: string; description?: string; caption?: string };
  className?: string;
};
