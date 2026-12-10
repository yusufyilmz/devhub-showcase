import type { HTMLAttributes } from "react";

import { cn } from "cn";

export type FlexDirection = "row" | "column";
export type FlexGap = "sm" | "md" | "lg";
export type FlexAlign = "start" | "center" | "end" | "stretch" | "baseline";
export type FlexJustify = "start" | "center" | "end" | "between";

export interface FlexProps extends HTMLAttributes<HTMLElement> {
  align?: FlexAlign;
  as?: "div" | "section" | "nav" | "ul" | "ol";
  direction?: FlexDirection;
  gap?: FlexGap;
  justify?: FlexJustify;
  wrap?: boolean;
}

const directionClasses = {
  column: "flex-col",
  row: "flex-row",
} satisfies Record<FlexDirection, string>;

const gapClasses = {
  lg: "gap-lg",
  md: "gap-md",
  sm: "gap-sm",
} satisfies Record<FlexGap, string>;

const alignClasses = {
  baseline: "items-baseline",
  center: "items-center",
  end: "items-end",
  start: "items-start",
  stretch: "items-stretch",
} satisfies Record<FlexAlign, string>;

const justifyClasses = {
  between: "justify-between",
  center: "justify-center",
  end: "justify-end",
  start: "justify-start",
} satisfies Record<FlexJustify, string>;

export function Flex({
  align,
  as: Component = "div",
  className,
  direction = "row",
  gap = "md",
  justify,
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
        align && alignClasses[align],
        justify && justifyClasses[justify],
        wrap && "flex-wrap",
        className,
      )}
    />
  );
}
