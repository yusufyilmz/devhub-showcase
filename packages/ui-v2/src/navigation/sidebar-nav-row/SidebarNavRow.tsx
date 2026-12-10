"use client";

import {
  type ComponentProps,
  createContext,
  type ElementType,
  type ReactNode,
  useContext,
} from "react";

import { cn } from "cn";
import { ChevronRight } from "lucide-react";

/** Set by AppSidebar in its icon rail, so rows inside it show icons without labels. */
export const SidebarCollapsedContext = createContext(false);

const slotClass = "grid size-4 shrink-0 place-items-center text-muted-foreground [&_svg]:size-4";

export type SidebarNavRowProps = Omit<ComponentProps<"a">, "children" | "title"> & {
  /** Row text. In the icon rail it stays available to screen readers only. */
  label: ReactNode;
  icon?: ReactNode;
  /** Destination. Rows without one render a button, which can toggle a group. */
  href?: string;
  /** Link component the host passes in, such as a router link. Defaults to a plain anchor. */
  linkAs?: ElementType;
  /** Marks the row for the current page with `aria-current`. */
  active?: boolean;
  /** Shows a chevron that turns when `aria-expanded` is true. */
  showChevron?: boolean;
  /** Trailing icon, such as a status mark. Hidden in the icon rail. */
  endIcon?: ReactNode;
  /** Overrides the sidebar's collapsed state for this row. */
  collapsed?: boolean;
};

/**
 * One row in a sidebar. It renders a link or a button, shows the focus ring and active state, and
 * forwards extra props, so it can also be a Radix trigger through `asChild`.
 */
export function SidebarNavRow({
  label,
  icon,
  href,
  linkAs,
  active = false,
  showChevron = false,
  endIcon,
  collapsed,
  className,
  ...props
}: SidebarNavRowProps) {
  const sidebarCollapsed = useContext(SidebarCollapsedContext);
  const iconOnly = collapsed ?? sidebarCollapsed;
  const Element: ElementType = href ? (linkAs ?? "a") : "button";
  const visibleEnd = Boolean(endIcon) && !iconOnly;
  const visibleChevron = showChevron && !iconOnly;

  return (
    <Element
      aria-current={href && active ? "page" : undefined}
      className={cn(
        "group flex h-8 min-w-0 cursor-pointer items-center gap-2 rounded-md px-2 text-left text-sm leading-[18px] text-foreground outline-none transition-colors motion-duration-fast hover:bg-muted focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring",
        active && "bg-muted font-medium",
        iconOnly && "w-8 justify-center px-0",
        className,
      )}
      data-active={active || undefined}
      data-collapsed={iconOnly || undefined}
      data-slot="sidebar-nav-row"
      {...(href ? { href } : { type: "button" as const })}
      {...props}
    >
      {icon ? (
        <span aria-hidden="true" className={slotClass}>
          {icon}
        </span>
      ) : null}
      {iconOnly ? (
        <span className="sr-only">{label}</span>
      ) : (
        <span className="min-w-0 flex-1 truncate">{label}</span>
      )}
      {visibleEnd ? (
        <span aria-hidden="true" className={slotClass}>
          {endIcon}
        </span>
      ) : null}
      {visibleChevron ? (
        <ChevronRight
          aria-hidden="true"
          className="size-4 shrink-0 text-muted-foreground transition-transform motion-duration-fast group-aria-expanded:rotate-90"
          strokeWidth={2}
        />
      ) : null}
    </Element>
  );
}
