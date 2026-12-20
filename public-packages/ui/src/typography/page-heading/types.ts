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
  accent?: string;
};

export type PageHeadingProps = {
  role?: PageHeadingRole;
  heading?: PageHeadingContent;
  breadcrumb?: ReactNode;
  actions?: ReactNode;
  children?: ReactNode;
  className?: string;
  /** `gradient` pans the theme gradient across the accent line, or the whole title without one. */
  textEffect?: HeadingTextEffect;
};
