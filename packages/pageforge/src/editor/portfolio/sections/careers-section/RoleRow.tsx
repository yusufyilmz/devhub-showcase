import type { ReactNode } from "react";

import { ChevronDown } from "lucide-react";

export type RoleRowProps = { title: string; meta?: string; body?: ReactNode; open?: boolean };

export function RoleRow({ title, meta, body, open = false }: RoleRowProps) {
  return (
    <details
      className="group min-w-0 rounded-xl border border-border bg-card p-lg text-card-foreground transition-colors hover:border-primary/60 focus-within:ring-2 focus-within:ring-ring open:border-primary"
      open={open}
    >
      <summary className="flex min-w-0 cursor-pointer list-none items-center justify-between gap-md rounded-lg focus-visible:outline-2 focus-visible:outline-ring [&::-webkit-details-marker]:hidden">
        <span className="grid min-w-0 gap-sm">
          {meta && (
            <span className="w-fit rounded-full bg-muted px-sm py-xs font-mono text-xs uppercase text-muted-foreground">
              {meta}
            </span>
          )}
          <span className="text-xl font-semibold wrap-anywhere">{title}</span>
        </span>
        <span className="grid size-10 shrink-0 place-items-center rounded-full bg-muted group-open:bg-primary group-open:text-primary-foreground">
          <ChevronDown aria-hidden="true" className="size-4 group-open:rotate-180" />
        </span>
      </summary>
      {body && (
        <div className="mt-md grid min-w-0 gap-sm leading-relaxed text-muted-foreground">
          {body}
        </div>
      )}
    </details>
  );
}
