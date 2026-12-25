import type { MouseEventHandler, ReactNode } from "react";

import { Button, buttonVariants } from "../../actions/button";
import { cn } from "../../styles/cn";
import { Typography } from "../../typography/typography";
import { Card } from "../card";

export type CatalogItemKind = "app" | "content" | "page" | "template";
export type CatalogItemState = "default" | "selected" | "unavailable";

export type CatalogItemAction = { label: string } & (
  | { href: string; onClick?: never }
  | { href?: never; onClick: MouseEventHandler<HTMLButtonElement> }
);

export type CatalogItemCardProps = {
  /** Figma `kind`: the item type shown as a label. */
  kind: CatalogItemKind;
  /** Figma `state`. Selected adds a primary border; unavailable disables actions. */
  state?: CatalogItemState;
  /** Figma `Title`. */
  title: string;
  /** Figma `Summary`. */
  summary?: string;
  /** Figma `Metadata`. */
  metadata?: string;
  /** Figma `Preview media` slot. */
  preview?: ReactNode;
  /** Opt-in fine-pointer zoom for the preview media. */
  zoomPreview?: boolean;
  /** Optional first action (Figma `Primary action`). */
  primaryAction?: CatalogItemAction;
  /** Optional second action (Figma `Preview action`). */
  secondaryAction?: CatalogItemAction;
  kindLabel?: string;
  statusLabel?: string;
  className?: string;
};

const kindLabels: Record<CatalogItemKind, string> = {
  app: "App",
  content: "Content",
  page: "Page",
  template: "Template",
};
const stateLabels: Record<CatalogItemState, string | undefined> = {
  default: undefined,
  selected: "Selected",
  unavailable: "Unavailable",
};

/** Show a template, page, app or content item with its kind, state, preview and actions. */
export function CatalogItemCard({
  className,
  kind,
  kindLabel = kindLabels[kind],
  metadata,
  preview,
  primaryAction,
  secondaryAction,
  state = "default",
  statusLabel = stateLabels[state],
  summary,
  title,
  zoomPreview = false,
}: CatalogItemCardProps) {
  const unavailable = state === "unavailable";
  return (
    <Card
      className={cn(
        "w-full gap-lg rounded-lg border-border bg-gradient-to-br from-card to-muted/40 p-lg",
        state === "selected" && "border-2 border-primary",
        className,
      )}
      data-kind={kind}
      data-slot="catalog-item-card"
      data-state={state}
      layout="custom"
    >
      <div className="flex min-h-5.5 items-center justify-between gap-s">
        <span className="text-xs font-medium text-foreground">{kindLabel}</span>
        {statusLabel ? (
          <span
            className={cn(
              "inline-flex min-h-5.5 items-center rounded-full px-s text-xs",
              state === "selected"
                ? "bg-primary text-primary-foreground"
                : "bg-muted text-muted-foreground",
            )}
            data-slot="catalog-item-status"
          >
            {statusLabel}
          </span>
        ) : null}
      </div>
      {preview ? (
        <div
          className="group/preview min-w-0 overflow-hidden rounded-lg"
          data-slot="catalog-item-preview"
        >
          {zoomPreview && !unavailable ? (
            <div className="motion-safe:transition-transform motion-safe:duration-[calc(var(--transition-medium)*var(--motion-scale,1))] motion-safe:[@media(hover:hover)_and_(pointer:fine)]:group-hover/preview:[scale:calc(1_+_0.03*var(--motion-scale,1))]">
              {preview}
            </div>
          ) : (
            preview
          )}
        </div>
      ) : null}
      <div className="grid min-w-0 gap-s wrap-anywhere">
        <Typography
          as="h3"
          className="text-2xl font-semibold leading-7.25 text-foreground"
          variant="inherit"
        >
          {title}
        </Typography>
        {summary ? (
          <Typography
            as="p"
            className="text-base leading-6 text-muted-foreground"
            variant="inherit"
          >
            {summary}
          </Typography>
        ) : null}
        {metadata ? (
          <Typography
            as="p"
            className="text-xs leading-4.5 text-muted-foreground"
            variant="inherit"
          >
            {metadata}
          </Typography>
        ) : null}
      </div>
      {primaryAction || secondaryAction ? (
        <div className="flex flex-wrap items-center justify-between gap-s">
          <CatalogAction action={primaryAction} disabled={unavailable} variant="default" />
          <CatalogAction action={secondaryAction} disabled={unavailable} variant="link" />
        </div>
      ) : null}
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
  variant: "default" | "link";
}) {
  if (!action) return null;
  if (action.href && !disabled) {
    return (
      <a
        className={cn(
          buttonVariants({ size: "lg", variant }),
          variant === "link" && "text-primary",
        )}
        href={action.href}
      >
        {action.label}
      </a>
    );
  }
  return (
    <Button
      className={cn(variant === "link" && "text-primary")}
      disabled={disabled}
      onClick={action.onClick}
      size="lg"
      variant={variant}
    >
      {action.label}
    </Button>
  );
}
