import type { ComponentProps, ReactNode } from "react";

import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "cn";
import { CircleAlert, CircleCheck, Info } from "lucide-react";

export const bannerVariants = cva(
  "flex w-full items-center gap-3 rounded-md border px-4 py-3 text-sm leading-5 text-foreground",
  {
    defaultVariants: { tone: "default" },
    variants: {
      tone: {
        default: "border-border bg-muted",
        error: "border-destructive/40 bg-destructive/10",
        info: "border-info/40 bg-info/10",
        success: "border-success/40 bg-success/10",
      },
    },
  },
);

export type BannerVariants = VariantProps<typeof bannerVariants>;

export type BannerProps = ComponentProps<"div"> &
  BannerVariants & {
    /** Message shown across the page or section. */
    children: ReactNode;
  };

const icons = {
  default: null,
  error: CircleAlert,
  info: Info,
  success: CircleCheck,
} as const;

/** A persistent, page-level message. The tone icon is decorative; the message states the meaning. */
export function Banner({ className, tone = "default", children, ...props }: BannerProps) {
  const Icon = icons[tone ?? "default"];

  return (
    <div
      className={cn(bannerVariants({ tone }), className)}
      data-slot="banner"
      data-tone={tone}
      role={tone === "error" ? "alert" : undefined}
      {...props}
    >
      {Icon ? <Icon aria-hidden="true" className="size-4 shrink-0" /> : null}
      <div className="min-w-0 flex-1">{children}</div>
    </div>
  );
}
