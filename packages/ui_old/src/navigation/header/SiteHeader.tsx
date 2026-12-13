import type { ReactNode } from "react";

import { cn } from "cn";

export type SiteHeaderProps = {
  actions?: ReactNode;
  className?: string;
  sidebarTrigger?: ReactNode;
  title: string;
};

export function SiteHeader({ actions, className, sidebarTrigger, title }: SiteHeaderProps) {
  return (
    <header
      className={cn("@container border-b border-border bg-background px-md py-sm", className)}
      data-slot="site-header"
    >
      <div className="flex flex-col gap-sm @min-[480px]:flex-row @min-[480px]:justify-between">
        <div className="flex min-w-0 items-center gap-sm">
          {sidebarTrigger ? (
            <div className="shrink-0 border-e border-border pe-sm">{sidebarTrigger}</div>
          ) : null}
          <h1 className="font-semibold text-lg wrap-anywhere">{title}</h1>
        </div>
        {actions ? <div className="flex flex-wrap items-center gap-2">{actions}</div> : null}
      </div>
    </header>
  );
}
