import type { ReactNode } from "react";

import { cn } from "cn";

import { PageHeader } from "../../components/page-header";

export { PageTitle } from "../../components/page-title";

export const shellWidthClassName =
  "mx-auto w-full max-w-[var(--layout-max)] px-[var(--layout-gutter)]";

type ShellLayoutProps = {
  children: ReactNode;
  description?: ReactNode;
  headerActions?: ReactNode;
  innerClassName?: string;
  className?: string;
  title?: ReactNode;
};

export function ShellLayout({
  children,
  description,
  headerActions,
  innerClassName,
  className = `${shellWidthClassName} pt-[var(--section-space)] pb-[var(--space-3xl)]`,
  title,
}: ShellLayoutProps) {
  const header = (
    <PageHeader
      actions={headerActions}
      className={innerClassName ? "mb-4" : undefined}
      description={description}
      title={title}
    />
  );

  return (
    <div className={cn(className, "motion-safe:animate-view-reveal")} data-slot="page-content">
      {innerClassName ? (
        <div className={innerClassName}>
          {header}
          {children}
        </div>
      ) : (
        <>
          {header}
          {children}
        </>
      )}
    </div>
  );
}
