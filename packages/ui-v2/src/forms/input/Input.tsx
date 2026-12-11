import type { ComponentProps } from "react";

import { cn } from "cn";

export type InputProps = Omit<ComponentProps<"input">, "size"> & {
  /** `comfortable` is the 44px field; `compact` is the 36px default. */
  density?: "compact" | "comfortable";
  /** Native `size` attribute (visible character width), kept for callers that need it. */
  htmlSize?: number;
  /** `portfolio` is the larger, rounded field used on public portfolio pages. */
  size?: "default" | "portfolio";
  /** Skips the field styling, for callers that style the input themselves. */
  unstyled?: boolean;
};

export function Input({
  className,
  density = "compact",
  htmlSize,
  size = "default",
  type,
  unstyled = false,
  ...props
}: InputProps) {
  if (unstyled) {
    return <input className={className} size={htmlSize} type={type} {...props} />;
  }

  return (
    <input
      className={cn(
        "w-full min-w-0 rounded-md border border-muted-foreground bg-background px-(--spacing-sm) text-sm leading-[18px] text-foreground outline-none transition-[color,border-color,box-shadow] motion-duration-fast selection:bg-primary selection:text-primary-foreground placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring aria-invalid:border-destructive aria-invalid:ring-2 aria-invalid:ring-destructive/20 disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50",
        density === "comfortable" ? "h-11" : "h-9",
        size === "portfolio" &&
          "h-[59px] rounded-2xl bg-card px-(--spacing-md) text-base leading-[25px]",
        className,
      )}
      data-density={density}
      data-size={size}
      data-slot="input"
      size={htmlSize}
      type={type}
      {...props}
    />
  );
}
