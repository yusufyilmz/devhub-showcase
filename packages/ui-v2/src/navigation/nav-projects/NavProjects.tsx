"use client";

import type { ComponentProps, ElementType, ReactNode } from "react";
import { useContext } from "react";

import { cn } from "cn";
import { Ellipsis } from "lucide-react";

import { IconButton } from "../../actions/icon-button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from "../../overlays/dropdown-menu";
import { SidebarCollapsedContext, SidebarNavRow } from "../sidebar-nav-row/SidebarNavRow";

export type NavProjectsItem = {
  /** Name of the project or document. Also names its action button for screen readers. */
  name: string;
  icon?: ReactNode;
  href?: string;
  active?: boolean;
  onSelect?: () => void;
  /** Menu items for the row's action button, such as "Rename" or "Delete". */
  menu?: ReactNode;
};

export type NavProjectsProps = Omit<ComponentProps<"div">, "children"> & {
  label?: string;
  items: NavProjectsItem[];
  /** Adds a More row that opens the full list. */
  more?: { label?: string; href?: string; onSelect?: () => void };
  /** Link component the host passes in, such as a router link. */
  linkAs?: ElementType;
};

function ItemMenu({ name, children }: { name: string; children: ReactNode }) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <IconButton
          aria-label={`More actions for ${name}`}
          className="[@media(hover:hover)]:opacity-0 [@media(hover:hover)]:group-hover/row:opacity-100 [@media(hover:hover)]:group-focus-within/row:opacity-100 [@media(hover:hover)]:data-[state=open]:opacity-100"
          size="sm"
          variant="ghost"
        >
          <Ellipsis aria-hidden="true" />
        </IconButton>
      </DropdownMenuTrigger>
      <DropdownMenuContent
        align="start"
        aria-label={`Actions for ${name}`}
        className="rounded-lg"
        side="right"
      >
        {children}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

/** A labelled list of projects, each with an action menu. Used by NavProjects and NavDocuments. */
export function NavProjects({
  label = "Projects",
  items,
  more,
  linkAs,
  className,
  ...props
}: NavProjectsProps) {
  const collapsed = useContext(SidebarCollapsedContext);

  return (
    <section
      aria-label={label}
      className={cn("flex flex-col gap-1", className)}
      data-slot="nav-projects"
      {...props}
    >
      <div
        className={cn(
          "px-2 pb-1 text-xs leading-4 font-medium text-muted-foreground",
          collapsed && "sr-only",
        )}
      >
        {label}
      </div>
      <ul className="flex flex-col gap-0.5">
        {items.map((item) => (
          <li className="group/row flex items-center gap-1" key={item.name}>
            <SidebarNavRow
              active={item.active}
              className="flex-1"
              href={item.href}
              icon={item.icon}
              label={item.name}
              linkAs={linkAs}
              onClick={item.onSelect}
            />
            {item.menu && !collapsed ? <ItemMenu name={item.name}>{item.menu}</ItemMenu> : null}
          </li>
        ))}
        {more ? (
          <li>
            <SidebarNavRow
              href={more.href}
              icon={<Ellipsis aria-hidden="true" />}
              label={more.label ?? "More"}
              linkAs={linkAs}
              onClick={more.onSelect}
            />
          </li>
        ) : null}
      </ul>
    </section>
  );
}
