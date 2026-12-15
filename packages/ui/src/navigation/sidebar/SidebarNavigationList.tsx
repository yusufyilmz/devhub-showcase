"use client";

import type { ComponentProps, ElementType, ReactNode } from "react";
import { useContext } from "react";

import { Ellipsis } from "lucide-react";

import { cn } from "@shared/theme/cn";

import { Button } from "../../actions/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from "../../overlays/dropdown-menu";
import { navigationMenuShadow } from "../menu-styles";
import { SidebarCollapsedContext } from "./collapsed-context";
import { SidebarNavRow } from "./SidebarNavRow";

export type SidebarNavigationListItem = {
  /** Visible destination name. Also names its action button for screen readers. */
  name: string;
  icon?: ReactNode;
  href?: string;
  active?: boolean;
  onSelect?: () => void;
  /** Menu items for the row's action button, such as "Rename" or "Delete". */
  menu?: ReactNode;
};

type SidebarNavigationListOptions = {
  density?: "compact" | "comfortable";
  items: SidebarNavigationListItem[];
  /** Adds a More row that opens the full list. */
  more?: { label?: string; href?: string; onSelect?: () => void };
  /** Link component the host passes in, such as a router link. */
  linkAs?: ElementType;
};

export type SidebarNavigationListProps = SidebarNavigationListOptions &
  (
    | (Omit<ComponentProps<"section">, "children"> & { as?: "section"; label?: string })
    | (Omit<ComponentProps<"ul">, "children"> & { as: "ul"; label?: never })
  );

function ItemMenu({ name, children }: { name: string; children: ReactNode }) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          aria-label={`More actions for ${name}`}
          className="[@media(hover:hover)]:opacity-0 [@media(hover:hover)]:group-hover/row:opacity-100 [@media(hover:hover)]:group-focus-within/row:opacity-100 [@media(hover:hover)]:data-[state=open]:opacity-100"
          presentation="icon"
          size="sm"
          variant="ghost"
        >
          <Ellipsis aria-hidden="true" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent
        align="start"
        aria-label={`Actions for ${name}`}
        className={cn("rounded-lg", navigationMenuShadow)}
        side="right"
      >
        {children}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

/** Related sidebar destinations, with optional group label and actions. */
export function SidebarNavigationList({
  items,
  more,
  linkAs,
  density = "compact",
  className,
  ...root
}: SidebarNavigationListProps) {
  const collapsed = useContext(SidebarCollapsedContext);
  const rowClassName = !collapsed && density === "comfortable" ? "h-10" : undefined;

  const rows = (
    <>
      {items.map((item) => {
        const showActions = Boolean(item.menu) && !collapsed;
        return (
          <li
            className={showActions ? "group/row flex items-center gap-xs" : undefined}
            key={item.name}
          >
            <SidebarNavRow
              active={item.active}
              className={cn(showActions && "flex-1", rowClassName)}
              href={item.href}
              icon={item.icon}
              label={item.name}
              linkAs={linkAs}
              onClick={item.onSelect}
            />
            {showActions ? <ItemMenu name={item.name}>{item.menu}</ItemMenu> : null}
          </li>
        );
      })}
      {more ? (
        <li>
          <SidebarNavRow
            className={rowClassName}
            href={more.href}
            icon={<Ellipsis aria-hidden="true" />}
            label={more.label ?? "More"}
            linkAs={linkAs}
            onClick={more.onSelect}
          />
        </li>
      ) : null}
    </>
  );

  const listClassName = "flex flex-col gap-xs";
  if (root.as === "ul") {
    const { as: _as, label: _label, ...props } = root;
    return (
      <ul
        className={cn(listClassName, className)}
        data-density={density}
        data-slot="sidebar-navigation-list"
        {...props}
      >
        {rows}
      </ul>
    );
  }

  const { as: _as, label, ...props } = root;
  return (
    <section
      aria-label={label}
      className={cn("flex flex-col gap-xs", className)}
      data-density={density}
      data-slot="sidebar-navigation-list"
      {...props}
    >
      {label !== undefined ? (
        <div
          className={cn(
            "flex min-h-7 items-center px-s text-xs leading-4 font-medium text-muted-foreground",
            collapsed && "sr-only",
          )}
        >
          {label}
        </div>
      ) : null}
      <ul className={listClassName} data-density={density}>
        {rows}
      </ul>
    </section>
  );
}
