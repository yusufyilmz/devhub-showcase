import type { ComponentProps } from "react";

import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "cn";
import { CircleAlert, CircleCheck, TriangleAlert } from "lucide-react";

import { DecorativeIcon } from "./decorative-icon";

const feedbackIcons = {
  destructive: CircleAlert,
  success: CircleCheck,
  warning: TriangleAlert,
};

const bannerVariants = cva(
  "mb-4 flex w-full min-w-0 flex-wrap items-center gap-2 rounded-lg border px-4 py-3 text-sm leading-relaxed font-medium wrap-anywhere",
  {
    defaultVariants: {
      variant: "default",
    },
    variants: {
      variant: {
        default: "border-border bg-card text-card-foreground",
        destructive: "border-destructive/30 bg-destructive/10 text-destructive",
        success: "border-success/30 bg-success/15 text-success-foreground",
        warning: "border-warning/30 bg-warning/15 text-warning-foreground",
      },
    },
  },
);

type BannerProps = ComponentProps<"div"> &
  VariantProps<typeof bannerVariants> & {
    live?: "polite" | "assertive" | "off";
  };

export function Banner({
  className,
  children,
  live = "polite",
  role = "status",
  variant,
  ...props
}: BannerProps) {
  const Icon = variant && variant !== "default" ? feedbackIcons[variant] : null;
  return (
    <div
      aria-live={live}
      className={cn(bannerVariants({ variant }), className)}
      role={role}
      {...props}
    >
      {Icon && <DecorativeIcon icon={Icon} />}
      {children}
    </div>
  );
}
