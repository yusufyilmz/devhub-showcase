import type { ComponentProps, ReactNode } from "react";

import { cn } from "cn";

export type SiteHeaderProps = Omit<ComponentProps<"header">, "title"> & {
  /** Page or section name shown as the header's heading. */
  title: ReactNode;
  /** Content before the title, such as a sidebar toggle. */
  leading?: ReactNode;
  /** Search slot, usually SearchField. */
  search?: ReactNode;
  /** Actions slot, such as switches or a profile control. */
  actions?: ReactNode;
  /** Stacks the title above the controls on mobile. */
  viewport?: "desktop" | "mobile";
};

/** The header above a page's content. It holds the page title, search and actions. */
export function SiteHeader({
  title,
  leading,
  search,
  actions,
  viewport = "desktop",
  className,
  ...props
}: SiteHeaderProps) {
  const mobile = viewport === "mobile";

  return (
    <header
      className={cn(
        "flex border-b border-border bg-background px-4",
        mobile ? "flex-col gap-2 py-2" : "h-16 items-center gap-2",
        className,
      )}
      data-slot="site-header"
      data-viewport={viewport}
      {...props}
    >
      <div className={cn("flex min-w-0 items-center gap-3", mobile ? "w-full" : "flex-1")}>
        {leading}
        <h1 className="truncate text-base leading-6 font-semibold text-foreground">{title}</h1>
      </div>
      {search || actions ? (
        <div className={cn("flex items-center gap-2", mobile ? "w-full" : "ml-auto shrink-0")}>
          {search}
          {actions}
        </div>
      ) : null}
    </header>
  );
}
