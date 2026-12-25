import type { ReactNode } from "react";

import type { HeadingTextEffect } from "../heading-styles";

export type PageHeadingRole =
  | "off"
  | "standard"
  | "cinematic"
  | "landing"
  | "standard-accent"
  | "app-page"
  | "centered-page";

export type PageHeadingContent = {
  title: string;
  level?: 1 | 2 | 3;
  eyebrow?: string;
  description?: string;
  /** Second line of the title, painted in the accent. */
  accent?: ReactNode;
};

export type PageHeadingProps = {
  role?: PageHeadingRole;
  heading?: PageHeadingContent;
  breadcrumb?: ReactNode;
  actions?: ReactNode;
  children?: ReactNode;
  className?: string;
  /** `gradient` pans the theme gradient, `glint` sweeps a highlight: accent line, else the title. */
  textEffect?: HeadingTextEffect;
};
