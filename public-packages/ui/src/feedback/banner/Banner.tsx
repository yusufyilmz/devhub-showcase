import type { ComponentProps, ReactNode } from "react";

import { cva, type VariantProps } from "class-variance-authority";
import { CircleAlert, CircleCheck, Info, TriangleAlert } from "lucide-react";

import { cn } from "../../styles/cn";

export const bannerVariants = cva(
  "flex w-full items-center gap-s rounded-xl border bg-card px-sm py-s text-sm leading-4.5 font-medium text-card-foreground shadow-xs min-w-0 wrap-anywhere",
  {
    defaultVariants: { tone: "default" },
    variants: {
      tone: {
        default:
          "border-border [&_[data-slot=banner-icon]]:bg-primary/14 [&_[data-slot=banner-icon]]:text-primary",
        destructive:
          "border-destructive [&_[data-slot=banner-icon]]:bg-destructive/14 [&_[data-slot=banner-icon]]:text-destructive-text",
        error:
          "border-destructive [&_[data-slot=banner-icon]]:bg-destructive/14 [&_[data-slot=banner-icon]]:text-destructive-text",
        info: "border-status-info [&_[data-slot=banner-icon]]:bg-status-info/14 [&_[data-slot=banner-icon]]:text-status-info-icon dark:[&_[data-slot=banner-icon]]:text-status-info",
        success:
          "border-status-success [&_[data-slot=banner-icon]]:bg-status-success/14 [&_[data-slot=banner-icon]]:text-status-success-icon dark:[&_[data-slot=banner-icon]]:text-status-success",
        warning:
          "border-[color:var(--callout-border)] bg-[var(--feedback-warning-surface)] text-foreground [&_[data-slot=banner-icon]]:text-warning-text",
      },
    },
  },
);

export type BannerVariants = VariantProps<typeof bannerVariants>;

export type BannerProps = ComponentProps<"div"> &
  BannerVariants & {
    /** Message shown across the page or section. */
    children: ReactNode;
    live?: "polite" | "assertive" | "off";
  };

const icons = {
  default: Info,
  destructive: CircleAlert,
  error: CircleAlert,
  info: Info,
  success: CircleCheck,
  warning: TriangleAlert,
} as const;

/** A persistent, page-level message. The tone icon is decorative; the message states the meaning. */
export function Banner({
  className,
  tone = "default",
  children,
  live = "off",
  ...props
}: BannerProps) {
  const Icon = icons[tone ?? "default"];

  return (
    <div
      aria-live={live}
      className={cn(bannerVariants({ tone }), className)}
      data-slot="banner"
      data-tone={tone}
      role={tone === "error" || tone === "destructive" ? "alert" : undefined}
      {...props}
    >
      {Icon ? (
        <span
          aria-hidden="true"
          className="grid size-6 shrink-0 place-items-center rounded-md bg-current/14"
          data-slot="banner-icon"
        >
          <Icon className="size-4" />
        </span>
      ) : null}
      <div className="min-w-0 flex-1">{children}</div>
    </div>
  );
}
