import type { ComponentProps, ElementType } from "react";

import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@shared/theme/cn";

const codeVariants = cva(
  "inline-flex items-center rounded-md font-mono font-medium whitespace-nowrap",
  {
    defaultVariants: { size: "default", type: "default" },
    variants: {
      size: {
        default: "h-[30px] px-sm text-sm",
        lg: "h-[37px] px-md text-base",
        sm: "h-6 px-s text-xs",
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
  (VariantProps<typeof codeVariants> | { size?: "sm"; type: "inline" }) & {
    /** Element to render. Use `span` when the code sits inside another code element. */
    as?: "code" | "kbd" | "samp" | "span";
  };

/** A short piece of code, rendered in a box or within running text. */
export function Code({ as: Tag = "code", className, size, type, ...props }: CodeProps) {
  const Element: ElementType = Tag;
  const inline = type === "inline";

  return (
    <Element
      className={cn(
        inline
          ? "rounded-sm border border-border bg-background px-xs py-0.5 font-mono text-[0.8125rem] font-medium text-foreground"
          : codeVariants({ size, type }),
        className,
      )}
      data-size={inline ? "sm" : (size ?? "default")}
      data-slot="code"
      data-type={type ?? "default"}
      {...props}
    />
  );
}
