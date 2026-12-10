"use client";

import type { ComponentProps, ElementType, ReactNode } from "react";

import { cn } from "cn";

import { SidebarNavRow } from "../sidebar-nav-row/SidebarNavRow";

export type NavSecondaryItem = {
  title: string;
  icon?: ReactNode;
  href?: string;
  active?: boolean;
  onSelect?: () => void;
};

export type NavSecondaryProps = Omit<ComponentProps<"ul">, "children"> & {
  items: NavSecondaryItem[];
  /** Link component the host passes in, such as a router link. */
  linkAs?: ElementType;
};

/** Utility links at the foot of a sidebar, such as Settings and Support. */
export function NavSecondary({ items, linkAs, className, ...props }: NavSecondaryProps) {
  return (
    <ul className={cn("flex flex-col gap-0.5", className)} data-slot="nav-secondary" {...props}>
      {items.map((item) => (
        <li key={item.title}>
          <SidebarNavRow
            active={item.active}
            href={item.href}
            icon={item.icon}
            label={item.title}
            linkAs={linkAs}
            onClick={item.onSelect}
          />
        </li>
      ))}
    </ul>
  );
}
