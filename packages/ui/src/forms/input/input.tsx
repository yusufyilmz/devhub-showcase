import type { ComponentProps, ReactNode } from "react";

import { cn } from "cn";

export type InputProps = Omit<ComponentProps<"input">, "size"> & {
  /** `comfortable` is the 44px field; `compact` is the 36px default. */
  density?: "compact" | "comfortable";
  /** Native `size` attribute (visible character width), kept for callers that need it. */
  htmlSize?: number;
  /** Decorative icon at the start of the styled field. */
  leadingIcon?: ReactNode;
  /** `portfolio` is the larger, rounded field used on public portfolio pages. */
  size?: "default" | "portfolio";
  /** Skips the field styling, for callers that style the input themselves. */
  unstyled?: boolean;
};

export function Input({
  className,
  density = "compact",
  htmlSize,
  leadingIcon,
  size = "default",
  type,
  unstyled = false,
  ...props
}: InputProps) {
  if (unstyled) {
    return <input className={className} size={htmlSize} type={type} {...props} />;
  }

  const field = (
    <input
      className={cn(
        "w-full min-w-0 rounded-md border border-muted-foreground bg-background px-sm shadow-xs text-sm leading-4.5 text-foreground outline-none transition-[color,border-color,box-shadow] motion-duration-fast selection:bg-primary selection:text-primary-foreground placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring aria-invalid:border-destructive aria-invalid:ring-2 aria-invalid:ring-destructive/20 disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50",
        density === "comfortable" ? "h-11" : "h-9",
        size === "portfolio" &&
          "h-[59px] rounded-2xl bg-card px-(--spacing-md) text-base leading-6.25",
        leadingIcon &&
          (size === "portfolio"
            ? "ps-[calc(var(--spacing-md)+1rem+var(--spacing-s))]"
            : "ps-[calc(var(--spacing-sm)+1rem+var(--spacing-s))]"),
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

  if (!leadingIcon) return field;

  return (
    <span className="relative block w-full min-w-0" data-slot="input-with-icon">
      <span
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute top-1/2 z-10 flex size-4 -translate-y-1/2 items-center text-muted-foreground [&>svg]:size-full",
          size === "portfolio" ? "start-(--spacing-md)" : "start-(--spacing-sm)",
          props.disabled && "opacity-50",
        )}
        data-slot="input-leading-icon"
      >
        {leadingIcon}
      </span>
      {field}
    </span>
  );
}
