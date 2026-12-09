// Heading composition adapted from DevHub Showcase PageHeader.
import type { ReactNode } from "react";

import { cn } from "cn";

import { PageTitle } from "./page-title";

export function PageHeader({
  actions,
  children,
  className,
  description,
  eyebrow,
  title,
}: {
  actions?: ReactNode;
  children?: ReactNode;
  className?: string;
  description?: ReactNode;
  eyebrow?: ReactNode;
  title?: ReactNode;
}) {
  if (!title && !description && !eyebrow && !actions && !children) {
    return null;
  }

  return (
    <header
      className={cn(
        "mb-[var(--space-xl)] grid min-w-0 gap-[var(--space-sm)] rounded-[var(--radius-card)] border bg-linear-to-br from-secondary/70 via-card to-card p-[var(--space-lg)] shadow-sm sm:p-[var(--space-xl)]",
        className,
      )}
    >
      {eyebrow ? (
        <p className="text-[length:var(--type-meta)] font-semibold tracking-wider text-muted-foreground uppercase">
          {eyebrow}
        </p>
      ) : null}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="flex min-w-0 flex-col gap-2">
          {title ? <PageTitle className="wrap-anywhere text-balance">{title}</PageTitle> : null}
          {description ? (
            <p className="max-w-prose text-[length:var(--type-body)] leading-[var(--type-body-leading)] text-pretty wrap-anywhere text-muted-foreground">
              {description}
            </p>
          ) : null}
        </div>
        {actions ? <div className="flex flex-wrap items-center gap-2">{actions}</div> : null}
      </div>
      {children}
    </header>
  );
}
