import type { ReactNode } from "react";

import { Button } from "../../actions/button";
import { cn } from "../../styles/cn";
import { PageMain, type PageMainProps } from "../page-shell/PageMain";

export type StudioPageProps = Omit<PageMainProps, "title"> & {
  actions?: ReactNode;
  /** The page one level up. */
  back?: { href: string; label: ReactNode };
  description?: ReactNode;
  /** The page's `h1`. Leave out when the content supplies its own heading. */
  title?: ReactNode;
};

/** One Studio screen inside `StudioLayout`: the main landmark, heading and optional background. */
export function StudioPage({
  actions,
  back,
  children,
  className,
  description,
  id = "admin-content",
  title,
  ...main
}: StudioPageProps) {
  return (
    <PageMain className={cn("[--studio-heading-gap:0px]", className)} id={id} {...main}>
      {(back || title) && (
        <header className="grid gap-xs">
          {back && (
            <Button className="w-fit" href={back.href} variant="link">
              {back.label}
            </Button>
          )}
          so pa
          {title && (
            <div className="flex flex-wrap items-center justify-between gap-md">
              <div className="grid min-w-0 gap-xs">
                <h1 className="text-3xl font-semibold tracking-tight wrap-anywhere">{title}</h1>
                {description && <p className="text-muted-foreground">{description}</p>}
              </div>
              {actions && <div className="flex flex-wrap items-center gap-sm">{actions}</div>}
            </div>
          )}
        </header>
      )}
      {children}
    </PageMain>
  );
}
