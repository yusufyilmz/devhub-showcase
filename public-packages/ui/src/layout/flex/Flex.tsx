import type { HTMLAttributes } from "react";

import { cn } from "../../styles/cn";

export type FlexDirection = "row" | "column";
export type FlexGap = "none" | "xs" | "sm" | "md" | "lg" | "xl";
export type FlexPadding = "none" | "xs" | "sm" | "md" | "lg" | "xl";
export type FlexBackground =
  | "none"
  | "card"
  | "muted"
  | "primary"
  | "secondary"
  | "accent"
  | "success"
  | "warning"
  | "info"
  | "destructive";
export type FlexBorder = "none" | "subtle" | "primary" | "accent" | "destructive";
export type FlexRadius = "none" | "sm" | "md" | "lg" | "xl" | "full";
export type FlexShadow = "none" | "xs" | "sm" | "md" | "lg";
export type FlexAlign = "start" | "center" | "end" | "stretch" | "baseline";
export type FlexJustify = "start" | "center" | "end" | "between" | "around" | "evenly";

export interface FlexProps extends HTMLAttributes<HTMLElement> {
  align?: FlexAlign;
  as?: "div" | "section" | "nav" | "ul" | "ol";
  /** Surface colour with its matching text colour. Default: none. */
  background?: FlexBackground;
  border?: FlexBorder;
  /** Centres the children on both axes. */
  center?: boolean;
  direction?: FlexDirection;
  gap?: FlexGap;
  justify?: FlexJustify;
  padding?: FlexPadding;
  radius?: FlexRadius;
  /** Up to `lg`: larger shadows are not part of the system. */
  shadow?: FlexShadow;
  wrap?: boolean;
}

const directionClasses = {
  column: "flex-col",
  row: "flex-row",
} satisfies Record<FlexDirection, string>;

const gapClasses = {
  lg: "gap-lg",
  md: "gap-md",
  none: "gap-0",
  sm: "gap-sm",
  xl: "gap-xl",
  xs: "gap-xs",
} satisfies Record<FlexGap, string>;

const paddingClasses = {
  lg: "p-lg",
  md: "p-md",
  none: "p-0",
  sm: "p-sm",
  xl: "p-xl",
  xs: "p-xs",
} satisfies Record<FlexPadding, string>;

const backgroundClasses = {
  accent: "bg-accent text-accent-foreground",
  card: "bg-card text-card-foreground",
  destructive: "bg-destructive text-destructive-foreground",
  info: "bg-info text-info-foreground",
  muted: "bg-muted text-muted-foreground",
  none: "",
  primary: "bg-primary text-primary-foreground",
  secondary: "bg-secondary text-secondary-foreground",
  success: "bg-success text-success-foreground",
  warning: "bg-warning text-warning-foreground",
} satisfies Record<FlexBackground, string>;

const borderClasses = {
  accent: "border border-accent",
  destructive: "border border-destructive",
  none: "",
  primary: "border border-primary",
  subtle: "border border-border/75",
} satisfies Record<FlexBorder, string>;

const radiusClasses = {
  full: "rounded-full",
  lg: "rounded-lg",
  md: "rounded-md",
  none: "rounded-none",
  sm: "rounded-sm",
  xl: "rounded-xl",
} satisfies Record<FlexRadius, string>;

const shadowClasses = {
  lg: "shadow-lg",
  md: "shadow-md",
  none: "shadow-none",
  sm: "shadow-sm",
  xs: "shadow-xs",
} satisfies Record<FlexShadow, string>;

const alignClasses = {
  baseline: "items-baseline",
  center: "items-center",
  end: "items-end",
  start: "items-start",
  stretch: "items-stretch",
} satisfies Record<FlexAlign, string>;

const justifyClasses = {
  around: "justify-around",
  between: "justify-between",
  center: "justify-center",
  end: "justify-end",
  evenly: "justify-evenly",
  start: "justify-start",
} satisfies Record<FlexJustify, string>;

/** Lay out children in a row or column with standard gaps. */
export function Flex({
  align,
  as: Component = "div",
  background = "none",
  border = "none",
  center = false,
  className,
  direction = "row",
  gap = "md",
  justify,
  padding,
  radius = "none",
  shadow = "none",
  wrap = false,
  ...props
}: FlexProps) {
  return (
    <Component
      {...props}
      className={cn(
        "flex min-w-0",
        directionClasses[direction],
        gapClasses[gap],
        center && "items-center justify-center",
        align && alignClasses[align],
        justify && justifyClasses[justify],
        padding && paddingClasses[padding],
        backgroundClasses[background],
        borderClasses[border],
        radiusClasses[radius],
        shadowClasses[shadow],
        wrap && "flex-wrap",
        className,
      )}
    />
  );
}
