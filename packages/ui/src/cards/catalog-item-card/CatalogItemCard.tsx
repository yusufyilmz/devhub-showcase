import { cn } from "cn";

import { Button } from "../../actions/button";
import { Badge } from "../../core/badge";
import { Card } from "../card";
import type { CatalogItemAction, CatalogItemCardProps } from "./types";

const kindLabels = { app: "App", content: "Content", page: "Page", template: "Template" };
const stateLabels = { default: undefined, selected: "Selected", unavailable: "Unavailable" };

export function CatalogItemCard({
  className,
  kind,
  kindLabel = kindLabels[kind],
  metadata,
  preview,
  primaryAction,
  secondaryAction,
  state = "default",
  status = stateLabels[state],
  summary,
  title,
}: CatalogItemCardProps) {
  const unavailable = state === "unavailable";
  return (
    <Card
      asChild
      className={cn(
        "flex w-full flex-col gap-sm rounded-lg border-border px-sm pt-sm pb-md inset-shadow-none",
        state === "selected" && "border-2 border-primary bg-primary/10",
        className,
      )}
      interaction="static"
      layout="plain"
    >
      <article data-kind={kind} data-state={state}>
        {preview ? (
          <div className={cn("min-w-0 overflow-hidden rounded-lg", unavailable && "opacity-70")}>
            {preview}
          </div>
        ) : null}
        <div className="flex flex-wrap items-center justify-between gap-xs">
          <Badge variant="outline">{kindLabel}</Badge>
          {status ? (
            <Badge variant={state === "selected" ? "default" : "secondary"}>{status}</Badge>
          ) : null}
        </div>
        <div className="grid min-w-0 gap-1.5 wrap-anywhere">
          <h3 className="font-semibold text-base leading-tight">{title}</h3>
          {summary ? <p className="text-sm text-muted-foreground">{summary}</p> : null}
          {metadata ? <p className="text-xs text-muted-foreground">{metadata}</p> : null}
        </div>
        {(primaryAction || secondaryAction) && (
          <div className="flex flex-wrap items-center gap-s">
            <CatalogAction action={primaryAction} disabled={unavailable} variant="default" />
            <CatalogAction action={secondaryAction} disabled={unavailable} variant="outline" />
          </div>
        )}
      </article>
    </Card>
  );
}

function CatalogAction({
  action,
  disabled,
  variant,
}: {
  action?: CatalogItemAction;
  disabled: boolean;
  variant: "default" | "outline";
}) {
  if (!action) return null;
  const className = "h-auto min-h-7 whitespace-normal wrap-anywhere";
  if (action.href && !disabled) {
    return (
      <Button asChild className={className} size="sm" variant={variant}>
        <a href={action.href}>{action.label}</a>
      </Button>
    );
  }
  return (
    <Button
      className={className}
      disabled={disabled}
      onClick={action.onClick}
      size="sm"
      variant={variant}
    >
      {action.label}
    </Button>
  );
}
