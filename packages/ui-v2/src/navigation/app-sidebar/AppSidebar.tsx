"use client";

import type { ComponentProps, ReactNode } from "react";

import { cn } from "cn";

import { Separator } from "../../layout/separator";
import { SidebarCollapsedContext } from "../sidebar-nav-row/SidebarNavRow";

export type AppSidebarProps = Omit<ComponentProps<"aside">, "children"> & {
  /** Names the sidebar for assistive technology, such as "Main navigation". */
  "aria-label": string;
  /** Header slot, usually TeamSwitcher. */
  header?: ReactNode;
  /** Footer slot, usually NavUser. */
  footer?: ReactNode;
  /** Navigation groups, such as NavMain, NavProjects and NavSecondary. */
  children: ReactNode;
  /** `icon` keeps a narrow rail with icons only. Rows inside it drop their labels. */
  state?: "expanded" | "icon";
};

/** The app's side navigation: a header, scrolling groups and a footer, with an icon-only rail. */
export function AppSidebar({
  header,
  footer,
  children,
  state = "expanded",
  className,
  ...props
}: AppSidebarProps) {
  const collapsed = state === "icon";

  return (
    <SidebarCollapsedContext.Provider value={collapsed}>
      <aside
        className={cn(
          "flex h-full min-h-0 shrink-0 flex-col gap-2 border-r border-border bg-background py-3",
          "transition-[width] ease-in-out duration-[calc(var(--transition-medium)*var(--motion-scale,1))]",
          collapsed ? "w-12 items-center px-2" : "w-64 px-3",
          className,
        )}
        data-slot="app-sidebar"
        data-state={state}
        {...props}
      >
        {header ? (
          <>
            <div className="w-full shrink-0">{header}</div>
            <Separator className="shrink-0" />
          </>
        ) : null}
        <div className="flex min-h-0 w-full flex-1 flex-col gap-4 overflow-y-auto">{children}</div>
        {footer ? (
          <>
            <Separator className="shrink-0" />
            <div className="w-full shrink-0">{footer}</div>
          </>
        ) : null}
      </aside>
    </SidebarCollapsedContext.Provider>
  );
}
