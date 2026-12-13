import { type ReactNode, useId } from "react";

import { cn } from "cn";

import { Typography } from "../../typography/typography";

export type InspectorState = "editing" | "read-only" | "empty";

export type InspectorPanelProps = {
  title: string;
  fields?: ReactNode;
  actions?: ReactNode;
  state?: InspectorState;
  emptyMessage?: ReactNode;
  status?: ReactNode;
  error?: ReactNode;
  className?: string;
};

export function InspectorPanel({
  title,
  fields,
  actions,
  state = "editing",
  emptyMessage = "Select an item to inspect.",
  status,
  error,
  className,
}: InspectorPanelProps) {
  const headingId = useId();
  return (
    <section
      aria-labelledby={headingId}
      className={cn(
        "grid min-w-0 content-start gap-md rounded-xl border border-border bg-card p-md text-card-foreground",
        className,
      )}
      data-slot="inspector-panel"
      data-state={state}
    >
      <header className="grid gap-xs border-b border-border pb-sm">
        <Typography
          as="h2"
          className="text-lg font-semibold wrap-anywhere"
          id={headingId}
          variant="inherit"
        >
          {title}
        </Typography>
        {state === "read-only" && (
          <Typography as="p" className="text-xs text-muted-foreground" variant="inherit">
            Read only
          </Typography>
        )}
      </header>
      {state === "empty" ? (
        <div className="text-sm text-muted-foreground">{emptyMessage}</div>
      ) : (
        fields && (
          <fieldset className="grid min-w-0 gap-sm" disabled={state === "read-only"}>
            {fields}
          </fieldset>
        )
      )}
      {status && (
        <div className="text-sm text-muted-foreground" role="status">
          {status}
        </div>
      )}
      {error && (
        <div className="text-sm text-destructive-text" role="alert">
          {error}
        </div>
      )}
      {actions && (
        <div className="flex flex-wrap gap-s border-t border-border pt-sm">{actions}</div>
      )}
    </section>
  );
}
