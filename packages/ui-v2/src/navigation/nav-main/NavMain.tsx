"use client";

import type { ComponentProps, ElementType, ReactNode } from "react";
import { useContext, useState } from "react";

import { cn } from "cn";
import { Collapsible as CollapsiblePrimitive } from "radix-ui";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "../../overlays/dropdown-menu";
import { SidebarCollapsedContext, SidebarNavRow } from "../sidebar-nav-row/SidebarNavRow";

export type NavMainLink = {
  title: string;
  href?: string;
  active?: boolean;
  onSelect?: () => void;
};

export type NavMainItem = NavMainLink & {
  icon?: ReactNode;
  /** Sub-links revealed by the item. The group opens on the active sub-link. */
  items?: NavMainLink[];
};

export type NavMainProps = Omit<ComponentProps<"div">, "children"> & {
  /** Group label, such as "Platform". Kept for screen readers in the icon rail. */
  label?: string;
  items: NavMainItem[];
  /** Link component the host passes in, such as a router link. */
  linkAs?: ElementType;
};

function NavMainGroup({ item, linkAs }: { item: NavMainItem; linkAs?: ElementType }) {
  const collapsed = useContext(SidebarCollapsedContext);
  const subItems = item.items ?? [];
  const [open, setOpen] = useState(subItems.some((sub) => sub.active));

  if (collapsed) {
    // The rail has no room for sub-links, so they open in a menu. A parent destination leads it.
    const links = item.href || item.onSelect ? [item, ...subItems] : subItems;
    const Link: ElementType = linkAs ?? "a";
    return (
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <SidebarNavRow
            active={item.active || subItems.some((sub) => sub.active)}
            icon={item.icon}
            label={item.title}
          />
        </DropdownMenuTrigger>
        <DropdownMenuContent label={item.title} side="right">
          {links.map((link) =>
            link.href ? (
              <DropdownMenuItem asChild key={link.title} onSelect={link.onSelect}>
                <Link aria-current={link.active ? "page" : undefined} href={link.href}>
                  {link.title}
                </Link>
              </DropdownMenuItem>
            ) : (
              <DropdownMenuItem key={link.title} onSelect={link.onSelect}>
                {link.title}
              </DropdownMenuItem>
            ),
          )}
        </DropdownMenuContent>
      </DropdownMenu>
    );
  }

  return (
    <CollapsiblePrimitive.Root className="flex flex-col gap-0.5" onOpenChange={setOpen} open={open}>
      <CollapsiblePrimitive.Trigger asChild>
        <SidebarNavRow active={item.active} icon={item.icon} label={item.title} showChevron />
      </CollapsiblePrimitive.Trigger>
      <CollapsiblePrimitive.Content className="ml-4 flex flex-col gap-0.5 border-l border-border pl-2">
        {subItems.map((sub) => (
          <SidebarNavRow
            active={sub.active}
            href={sub.href}
            key={sub.title}
            label={sub.title}
            linkAs={linkAs}
            onClick={sub.onSelect}
          />
        ))}
      </CollapsiblePrimitive.Content>
    </CollapsiblePrimitive.Root>
  );
}

/** A labelled group of primary destinations. Items with sub-links expand in place. */
export function NavMain({ label, items, linkAs, className, ...props }: NavMainProps) {
  const collapsed = useContext(SidebarCollapsedContext);

  return (
    <section
      aria-label={label}
      className={cn("flex flex-col gap-1", className)}
      data-slot="nav-main"
      {...props}
    >
      {label ? (
        <div
          className={cn(
            "px-2 pb-1 text-xs leading-4 font-medium text-muted-foreground",
            collapsed && "sr-only",
          )}
        >
          {label}
        </div>
      ) : null}
      {items.map((item) =>
        item.items?.length ? (
          <NavMainGroup item={item} key={item.title} linkAs={linkAs} />
        ) : (
          <SidebarNavRow
            active={item.active}
            href={item.href}
            icon={item.icon}
            key={item.title}
            label={item.title}
            linkAs={linkAs}
            onClick={item.onSelect}
          />
        ),
      )}
    </section>
  );
}
