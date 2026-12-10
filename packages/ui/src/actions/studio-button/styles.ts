import { cn } from "cn";

import { buttonVariants } from "../button";
import { getStudioButtonClass } from "./class";
import type { ButtonColor, StudioButtonProps, StudioButtonVariant } from "./types";

const solid: Record<ButtonColor, string> = {
  danger:
    "border-[color:var(--button-danger-fill,var(--destructive))] bg-[color:var(--button-danger-fill,var(--destructive))] text-[color:var(--button-danger-text,var(--destructive-foreground))] hover:bg-[color:var(--button-danger-fill,var(--destructive))]/90",
  info: "border-info bg-info text-info-foreground hover:bg-info/90",
  primary: "border-primary bg-primary text-primary-foreground hover:bg-primary/90",
  success: "border-success bg-success text-success-foreground hover:bg-success/90",
  warning: "border-warning bg-warning text-warning-foreground hover:bg-warning/90",
};

const outlined: Record<ButtonColor, string> = {
  danger: "border-destructive/30 bg-transparent text-foreground hover:bg-destructive/10",
  info: "border-info/30 bg-transparent text-foreground hover:bg-info/10",
  primary: "border-border/75 text-foreground hover:bg-muted",
  success: "border-success/30 bg-transparent text-foreground hover:bg-success/10",
  warning: "border-warning/30 bg-transparent text-foreground hover:bg-warning/10",
};

const ghost: Record<ButtonColor, string> = {
  danger: "text-destructive hover:bg-destructive/10",
  info: "text-info hover:bg-info/10",
  primary: "",
  success: "text-success-text hover:bg-success/10",
  warning: "text-warning-text hover:bg-warning/10",
};

const colorsByVariant: Partial<Record<StudioButtonVariant, Record<ButtonColor, string>>> = {
  default: solid,
  ghost,
  outline: outlined,
  secondary: outlined,
};

const textClasses =
  "text-muted-foreground hover:bg-foreground/5 hover:text-foreground aria-expanded:bg-foreground/5 aria-expanded:text-foreground";

const cursor =
  "cursor-pointer aria-busy:cursor-progress disabled:cursor-not-allowed aria-disabled:cursor-not-allowed";

const extraLargeButtonSize =
  "h-10 gap-xs px-md has-data-[icon=inline-end]:pr-2 has-data-[icon=inline-start]:pl-2";

/** Studio looks and `unstyled` skip the shadcn base classes; the rest build on `buttonVariants`. */
export function isStandalone(variant: StudioButtonVariant) {
  return variant === "primary" || variant === "subtle" || variant === "unstyled";
}

export function studioButtonClasses({
  variant,
  size,
  colorScheme,
  fullWidth,
  className,
}: Pick<StudioButtonProps, "size" | "colorScheme" | "fullWidth" | "className"> & {
  variant: StudioButtonVariant;
}) {
  const color = colorScheme && colorsByVariant[variant]?.[colorScheme];
  const extra = cn(fullWidth && "w-full", color, className);
  if (variant === "primary" || variant === "subtle") {
    const studioSize = size === "sm" || size === "lg" || size === "xl" ? size : "md";
    return cn(getStudioButtonClass(variant, studioSize), cursor, extra);
  }
  if (variant === "unstyled") return cn(cursor, extra);
  const buttonSize = size === "md" ? "default" : size === "xl" ? null : size;
  return cn(
    buttonVariants({ size: buttonSize, variant: variant === "text" ? "ghost" : variant }),
    size === "xl" && extraLargeButtonSize,
    variant === "text" && textClasses,
    cursor,
    extra,
  );
}
