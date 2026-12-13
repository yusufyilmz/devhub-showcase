import type { ComponentProps, ReactNode } from "react";

import { cn } from "cn";
import { ArrowUpRight } from "lucide-react";

import { Badge } from "../../core/badge";

type QuickLinkItemContent = {
  badge?: string;
  className?: string;
  description?: string;
  icon?: ReactNode;
  indicator?: ReactNode;
  showIndicator?: boolean;
  title: string;
};

export type QuickLinkItemProps = QuickLinkItemContent &
  ({ disabled: true; href?: never } | { disabled?: false; href: string });

export function QuickLinkItem({
  badge,
  className,
  description,
  disabled,
  href,
  icon,
  indicator = <ArrowUpRight aria-hidden="true" />,
  showIndicator = true,
  title,
}: QuickLinkItemProps) {
  const itemClassName = cn(
    "flex min-h-[44px] min-w-0 items-center gap-3 rounded-md px-3 py-2 text-sm text-foreground",
    disabled
      ? "cursor-not-allowed text-muted-foreground"
      : "hover:bg-accent hover:text-accent-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
    className,
  );
  const content = (
    <>
      {icon ? (
        <span aria-hidden="true" className="shrink-0 [&_svg]:size-5">
          {icon}
        </span>
      ) : null}
      <span className="grid min-w-0 flex-1 gap-0.5 wrap-anywhere">
        <span className="font-medium">{title}</span>
        {description ? <span className="text-muted-foreground">{description}</span> : null}
      </span>
      {badge ? <Badge variant="secondary">{badge}</Badge> : null}
      {showIndicator ? (
        <span aria-hidden="true" className="shrink-0 [&_svg]:size-4">
          {indicator}
        </span>
      ) : null}
    </>
  );

  return (
    <a
      aria-disabled={disabled || undefined}
      className={itemClassName}
      data-slot="quick-link-item"
      href={href}
      role={disabled ? "link" : undefined}
      tabIndex={disabled ? -1 : undefined}
    >
      {content}
    </a>
  );
}

const layouts = {
  column: "grid-cols-1",
  grid: "grid-cols-1 @min-[580px]:grid-cols-2",
  row: "grid-cols-1 @min-[580px]:grid-cols-2 @min-[1050px]:grid-cols-4",
};

export type QuickLinksProps = ComponentProps<"nav"> & {
  "aria-label": string;
  layout?: keyof typeof layouts;
};

export function QuickLinks({ children, className, layout = "row", ...props }: QuickLinksProps) {
  return (
    <nav
      className={cn("@container min-w-0 rounded-lg border border-border bg-card p-3", className)}
      data-layout={layout}
      data-slot="quick-links"
      {...props}
    >
      <div className={cn("grid min-w-0 gap-2", layouts[layout])}>{children}</div>
    </nav>
  );
}
