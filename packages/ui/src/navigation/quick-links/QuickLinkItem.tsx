import type { ComponentProps, ReactNode } from "react";

import { ArrowUpRight } from "lucide-react";

import { cn } from "@shared/theme/cn";

export type QuickLinkItemProps = Omit<ComponentProps<"a">, "title"> & {
  title: string;
  description?: string;
  /** Leading glyph, usually a Lucide icon. */
  icon?: ReactNode;
  /** Small status element such as a "New" tag, placed before the indicator. */
  badge?: ReactNode;
  /** Trailing indicator. Pass `null` to hide it. Defaults to an arrow. */
  indicator?: ReactNode;
  /** Makes the link unavailable and removes it from the tab order. */
  disabled?: boolean;
  /** Destination, passed in by the app. Omit it when the link is disabled. */
  href?: string;
};

/** A single shortcut row with a title, optional description, icon, badge and indicator. */
export function QuickLinkItem({
  className,
  title,
  description,
  icon,
  badge,
  indicator,
  disabled = false,
  href,
  ...props
}: QuickLinkItemProps) {
  return (
    <a
      aria-disabled={disabled || undefined}
      className={cn(
        "group flex min-h-11 min-w-0 items-center gap-sm rounded-md px-s text-sm leading-normal text-foreground no-underline outline-none transition-colors motion-duration-fast",
        disabled
          ? "cursor-not-allowed text-muted-foreground"
          : "hover:bg-accent hover:text-accent-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
        className,
      )}
      data-disabled={disabled || undefined}
      data-slot="quick-link-item"
      href={disabled ? undefined : href}
      role={disabled ? "link" : undefined}
      tabIndex={disabled ? -1 : undefined}
      {...props}
    >
      {icon ? (
        <span aria-hidden="true" className="shrink-0 [&_svg]:size-6">
          {icon}
        </span>
      ) : null}
      <span className="grid min-w-0 flex-1 wrap-anywhere">
        <span className="font-medium">{title}</span>
        {description ? <span className="text-muted-foreground">{description}</span> : null}
      </span>
      {badge}
      {indicator === null ? null : (
        <span aria-hidden="true" className="shrink-0 [&_svg]:size-6">
          {indicator ?? <ArrowUpRight />}
        </span>
      )}
    </a>
  );
}
