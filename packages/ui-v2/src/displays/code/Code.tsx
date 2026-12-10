import type { ComponentProps, ElementType } from "react";

import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "cn";

const codeVariants = cva(
  "inline-flex items-center rounded-md font-mono font-medium whitespace-nowrap",
  {
    defaultVariants: { size: "default", type: "default" },
    variants: {
      size: {
        default: "h-[30px] px-(--spacing-sm) text-sm",
        lg: "h-[37px] px-(--spacing-md) text-base",
        sm: "h-6 px-(--spacing-s) text-xs",
      },
      type: {
        default: "bg-muted text-muted-foreground",
        destructive: "bg-destructive text-destructive-foreground",
        info: "bg-info text-info-foreground",
        primary: "bg-primary text-primary-foreground",
        secondary: "bg-secondary text-secondary-foreground",
        success: "bg-success text-success-foreground",
        warning: "bg-warning text-warning-foreground",
      },
    },
  },
);

export type CodeProps = Omit<ComponentProps<"code">, "type"> &
  VariantProps<typeof codeVariants> & {
    /** Element to render. Use `span` when the code sits inside another code element. */
    as?: "code" | "kbd" | "samp" | "span";
  };

/** A short, boxed piece of code, such as a command or a status label. */
export function Code({ as: Tag = "code", className, size, type, ...props }: CodeProps) {
  const Element: ElementType = Tag;

  return (
    <Element
      className={cn(codeVariants({ size, type }), className)}
      data-size={size ?? "default"}
      data-slot="code"
      data-type={type ?? "default"}
      {...props}
    />
  );
}
