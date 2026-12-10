import type { ComponentProps } from "react";

import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "cn";

const iconButtonVariants = cva(
  "inline-flex shrink-0 items-center justify-center rounded-md border border-transparent outline-none cursor-pointer transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:pointer-events-none disabled:cursor-not-allowed disabled:text-muted-foreground [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    defaultVariants: { size: "default", variant: "default" },
    variants: {
      size: {
        default: "size-9",
        lg: "size-10",
        sm: "size-7",
        xs: "size-6 [&_svg:not([class*='size-'])]:size-3",
      },
      variant: {
        default: "bg-primary text-primary-foreground hover:bg-primary/90",
        ghost: "text-muted-foreground hover:bg-muted hover:text-foreground",
        outline: "border-border bg-background text-foreground hover:bg-muted",
      },
    },
  },
);

export type IconButtonProps = ComponentProps<"button"> &
  VariantProps<typeof iconButtonVariants> & {
    /** Required: an icon-only control needs a name for assistive technology. */
    "aria-label": string;
  };

export function IconButton({
  className,
  variant = "default",
  size = "default",
  type = "button",
  ...props
}: IconButtonProps) {
  return (
    <button
      className={cn(
        iconButtonVariants({ size, variant }),
        !props.disabled && "motion-press",
        className,
      )}
      data-size={size}
      data-slot="icon-button"
      data-variant={variant}
      type={type}
      {...props}
    />
  );
}
