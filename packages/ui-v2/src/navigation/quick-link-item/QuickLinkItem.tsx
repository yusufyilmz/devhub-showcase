import type { ComponentProps, ReactNode } from "react";

import { cn } from "cn";
import { ArrowUpRight } from "lucide-react";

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
        "group flex min-h-[44px] min-w-0 items-center gap-3 rounded-md px-3 py-2 text-sm text-foreground no-underline outline-none transition-colors duration-150",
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
        <span aria-hidden="true" className="shrink-0 [&_svg]:size-5">
          {icon}
        </span>
      ) : null}
      <span className="grid min-w-0 flex-1 gap-0.5 wrap-anywhere">
        <span className="font-medium">{title}</span>
        {description ? <span className="text-muted-foreground">{description}</span> : null}
      </span>
      {badge}
      {indicator === null ? null : (
        <span aria-hidden="true" className="shrink-0 [&_svg]:size-4">
          {indicator ?? <ArrowUpRight />}
        </span>
      )}
    </a>
  );
}
