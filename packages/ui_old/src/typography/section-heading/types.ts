import type { ReactNode } from "react";

export type SectionHeadingLevel = 1 | 2 | 3;

export type SectionHeadingVariant =
  | "standard"
  | "display-sm"
  | "display"
  | "display-lg"
  | "theme-accent"
  | "library"
  | "library-stat";

export type SectionHeadingProps = {
  id: string;
  eyebrow?: string;
  title: string;
  description?: string;
  level: SectionHeadingLevel;
  variant?: SectionHeadingVariant;
  layout?: "standalone" | "responsive";
  accent?: string;
  actions?: ReactNode;
  stat?: { value: string; label: string; description?: string; caption?: string };
  className?: string;
};
