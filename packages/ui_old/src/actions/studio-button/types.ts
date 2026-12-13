import type { ComponentProps, ReactNode } from "react";

import type { VariantProps } from "class-variance-authority";

import type { buttonVariants } from "../button";

type ShadcnVariant = NonNullable<VariantProps<typeof buttonVariants>["variant"]>;

export type StudioButtonVariant = "primary" | "subtle" | "text" | "unstyled" | ShadcnVariant;

export type StudioButtonSize = "sm" | "md" | "lg" | "xl";

export type StudioButtonKind = "download" | "back" | "home" | "project" | "add";

export type ButtonColor = "primary" | "warning" | "danger" | "success" | "info";

export type StudioButtonProps = Omit<ComponentProps<"button">, "color"> & {
  /** Defaults to md. Existing Button size values remain supported. */
  size?: StudioButtonSize | VariantProps<typeof buttonVariants>["size"];
  variant?: StudioButtonVariant;
  /** Sets a default icon and label. Behaviour still comes from `onClick` or `href`. */
  kind?: StudioButtonKind;
  asChild?: boolean;
  colorScheme?: ButtonColor;
  fullWidth?: boolean;
  loading?: boolean;
  /** Text shown while loading; without it the children stay visible. */
  loadingLabel?: ReactNode;
  startIcon?: ReactNode;
  endIcon?: ReactNode;
  href?: string;
  target?: string;
  rel?: string;
  download?: string | boolean;
};
