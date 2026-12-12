import type { ComponentProps, ReactNode } from "react";

import type { ButtonVariants, IconButtonVariants } from "./styles";

export type ButtonContentProps = ComponentProps<"button"> & {
  /** Shows a spinner, keeps the label's width and blocks clicks. */
  loading?: boolean;
  /** Text announced while loading. Defaults to "Loading". */
  loadingLabel?: string;
  /** Skips variant styles and decorative motion. */
  unstyled?: boolean;
  startIcon?: ReactNode;
  endIcon?: ReactNode;
};

type CompactButtonProps = ButtonContentProps &
  ButtonVariants & {
    presentation?: "compact";
  };

export type IconButtonProps = ButtonContentProps &
  IconButtonVariants & {
    presentation: "icon";
    /** Required: an icon-only control needs a name for assistive technology. */
    "aria-label": string;
  };

export type ExpressiveButtonAppearance = "classic" | "signature" | "aurora" | "glass" | "luminous";
export type ExpressiveButtonEffect = "none" | "shimmer" | "spotlight";
export type ExpressiveButtonMotion = "none" | "lift" | "glow" | "sweep";

export type ExpressiveButtonProps = ButtonContentProps & {
  presentation: "expressive";
  variant?:
    | "primary"
    | "subtle"
    | "default"
    | "outline"
    | "secondary"
    | "ghost"
    | "text"
    | "link"
    | "destructive"
    | "unstyled";
  size?: "sm" | "md" | "lg" | "xl";
  /** Decorative layer behind the content. Classic keeps the original styling. */
  appearance?: ExpressiveButtonAppearance;
  /** One-shot sweep or cursor spotlight. Only enabled, non-loading buttons animate. */
  effect?: ExpressiveButtonEffect;
  /** Hover and focus motion: a 2px lift, a soft halo or one light sweep. Enabled buttons only. */
  motion?: ExpressiveButtonMotion;
};

type ExpressiveLinkProps = ComponentProps<"a"> &
  Pick<ExpressiveButtonProps, "presentation" | "variant" | "size" | "startIcon" | "endIcon"> & {
    href: string;
  };

export type ButtonProps =
  | ((CompactButtonProps | IconButtonProps | ExpressiveButtonProps) & { href?: never })
  | ExpressiveLinkProps;
