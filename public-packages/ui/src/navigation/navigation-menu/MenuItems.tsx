import type { ComponentProps, ElementType, ReactNode } from "react";

import { Button } from "../../actions/button";
import { cn } from "../../styles/cn";

export type MenuItemsItem = {
  label: string;
  /** Destination. Items without one render a button and call `onSelect`. */
  href?: string;
  /** Marks the item for the current page with `aria-current`. */
  active?: boolean;
  icon?: ReactNode;
  onSelect?: () => void;
};

export type MenuItemsProps = Omit<ComponentProps<"ul">, "children"> & {
  /** Names the list for assistive technology, such as "Portfolio sections". */
  "aria-label": string;
  items: MenuItemsItem[];
  /** `horizontal` fits a navbar; `vertical` fits a sheet or sidebar. */
  layout?: "horizontal" | "vertical";
  /** Link component the host passes in, such as a router link. Defaults to a plain anchor. */
  linkAs?: ElementType;
};

/** A flat list of links for a navbar or a mobile panel. Each item shows the current page. */
export function MenuItems({
  "aria-label": label,
  items,
  layout = "horizontal",
  linkAs,
  className,
  ...props
}: MenuItemsProps) {
  const Link: ElementType = linkAs ?? "a";
  const vertical = layout === "vertical";

  return (
    <nav aria-label={label}>
      <ul
        className={cn(
          "flex list-none",
          vertical ? "w-full flex-col gap-xs" : "flex-wrap items-center gap-1.5",
          className,
        )}
        data-layout={layout}
        data-slot="menu-items"
        {...props}
      >
        {items.map((item) => {
          const itemClass = cn(
            "inline-flex h-8 items-center gap-xs rounded-lg px-sm text-[length:calc(0.8125rem*var(--text-scale))] leading-5 text-muted-foreground transition-colors motion-duration-fast hover:bg-muted hover:text-foreground focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-offset-2 focus-visible:outline-ring [&_svg]:size-4",
            vertical && "w-full justify-center text-sm",
            item.active && "bg-primary/12 font-medium text-primary",
          );
          const content = (
            <>
              {item.icon}
              {item.label}
            </>
          );
          return (
            <li className={cn(vertical && "w-full")} key={item.label}>
              {item.href ? (
                <Link
                  aria-current={item.active ? "page" : undefined}
                  className={itemClass}
                  href={item.href}
                >
                  {content}
                </Link>
              ) : (
                <Button
                  aria-current={item.active ? "page" : undefined}
                  className={cn(itemClass, "cursor-pointer")}
                  onClick={item.onSelect}
                  type="button"
                  unstyled
                >
                  {content}
                </Button>
              )}
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
