import type { UrlObject } from "node:url";
import type { ComponentProps, ElementType, ReactNode } from "react";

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

export type ButtonAppearance = NonNullable<ButtonVariants["appearance"]>;
export type ButtonEffect = "none" | "shimmer" | "spotlight";
export type ButtonMotion = "none" | "lift" | "glow" | "sweep";

type StandardButtonProps = ButtonContentProps &
  ButtonVariants & {
    presentation?: never;
    /** One-shot sweep or cursor spotlight for enabled buttons. */
    effect?: ButtonEffect;
    /** Hover and focus motion for enabled buttons. */
    motion?: ButtonMotion;
  };

export type IconButtonProps = ButtonContentProps &
  IconButtonVariants & {
    presentation: "icon";
    /** Required: an icon-only control needs a name for assistive technology. */
    "aria-label": string;
    appearance?: never;
    effect?: never;
    motion?: never;
  };

export type NativeButtonProps = (StandardButtonProps | IconButtonProps) & { href?: never };

type ButtonLinkProps = Omit<ComponentProps<"a">, "href"> &
  Pick<
    StandardButtonProps,
    "variant" | "size" | "startIcon" | "endIcon" | "appearance" | "motion"
  > &
  ({ href: string; linkAs?: never } | { href: string | UrlObject; linkAs: ElementType });

export type ButtonProps = NativeButtonProps | ButtonLinkProps;
