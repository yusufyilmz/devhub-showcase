"use client";

import type { ComponentProps, ReactNode } from "react";

import { cn } from "@shared/theme/cn";

import { Separator } from "../../layout/separator";
import { SidebarCollapsedContext } from "./collapsed-context";

export type SidebarProps = Omit<ComponentProps<"aside">, "children"> & {
  /** Names the sidebar for assistive technology, such as "Main navigation". */
  "aria-label": string;
  /** Header slot, usually TeamSwitcher. */
  header?: ReactNode;
  /** Footer slot, usually NavUser. */
  footer?: ReactNode;
  /** Navigation groups, such as NavMain and SidebarNavigationList. */
  children: ReactNode;
  /** `icon` keeps a narrow rail with icons only. Rows inside it drop their labels. */
  state?: "expanded" | "icon";
};

/** The app's side navigation: a header, scrolling groups and a footer, with an icon-only rail. */
export function Sidebar({
  header,
  footer,
  children,
  state = "expanded",
  className,
  ...props
}: SidebarProps) {
  const collapsed = state === "icon";

  return (
    <SidebarCollapsedContext.Provider value={collapsed}>
      <aside
        className={cn(
          "relative flex h-full min-h-0 shrink-0 flex-col bg-background after:pointer-events-none after:absolute after:inset-y-0 after:end-0 after:border-e after:border-border",
          "transition-[width] ease-in-out duration-[calc(var(--transition-medium)*var(--motion-scale,1))]",
          collapsed ? "w-12" : "w-64",
          className,
        )}
        data-slot="sidebar"
        data-state={state}
        {...props}
      >
        {header ? (
          <>
            <div className="flex min-h-16 w-full shrink-0 items-center px-s in-data-[state=icon]:px-0 in-data-[state=icon]:justify-center">
              {header}
            </div>
            <Separator className="shrink-0" />
          </>
        ) : null}
        <div className="flex min-h-0 w-full flex-1 flex-col gap-sm overflow-y-auto p-s in-data-[state=icon]:items-center in-data-[state=icon]:px-0">
          {children}
        </div>
        {footer ? (
          <>
            <Separator className="shrink-0" />
            <div className="flex min-h-16 w-full shrink-0 items-center px-s in-data-[state=icon]:px-0 in-data-[state=icon]:justify-center">
              {footer}
            </div>
          </>
        ) : null}
      </aside>
    </SidebarCollapsedContext.Provider>
  );
}
