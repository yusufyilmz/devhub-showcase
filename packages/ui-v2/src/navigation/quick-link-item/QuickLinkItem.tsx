import type { ComponentProps, ReactNode } from "react";

import { cn } from "cn";
import { ChevronRight } from "lucide-react";

export type QuickLinkItemProps = Omit<ComponentProps<"a">, "title"> & {
  title: string;
  description?: string;
  /** Leading glyph, usually a Lucide icon. */
  icon?: ReactNode;
  /** Small status element such as a "New" tag, placed after the title. */
  badge?: ReactNode;
  /** Trailing indicator. Pass `null` to hide it. Defaults to a chevron. */
  indicator?: ReactNode;
  /** Makes the link unavailable and removes it from the tab order. */
  disabled?: boolean;
  /** Destination, passed in by the app. Omit it when the link is disabled. */
  href?: string;
};

/** A single shortcut card with a title, optional description, icon, badge and indicator. */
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
        "group flex min-w-0 items-center gap-3 rounded-lg border border-border bg-card p-3 text-card-foreground no-underline outline-none transition-colors duration-150 hover:bg-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring aria-disabled:pointer-events-none aria-disabled:opacity-50",
        className,
      )}
      data-disabled={disabled || undefined}
      data-slot="quick-link-item"
      href={disabled ? undefined : href}
      tabIndex={disabled ? -1 : undefined}
      {...props}
    >
      {icon ? (
        <span
          aria-hidden="true"
          className="inline-flex size-9 shrink-0 items-center justify-center rounded-md bg-muted text-primary [&_svg]:size-4"
        >
          {icon}
        </span>
      ) : null}
      <span className="flex min-w-0 flex-1 flex-col gap-0.5">
        <span className="flex min-w-0 items-center gap-2">
          <span className="truncate text-sm font-medium">{title}</span>
          {badge}
        </span>
        {description ? (
          <span className="truncate text-xs text-muted-foreground">{description}</span>
        ) : null}
      </span>
      {indicator === null ? null : (
        <span aria-hidden="true" className="shrink-0 text-muted-foreground">
          {indicator ?? <ChevronRight className="size-4" />}
        </span>
      )}
    </a>
  );
}
