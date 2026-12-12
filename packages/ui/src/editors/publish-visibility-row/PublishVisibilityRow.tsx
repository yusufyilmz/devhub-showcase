"use client";

import { cn } from "cn";

import { Badge } from "../../feedback/badge";
import { Switch } from "../../forms/switch";

export type PublishVisibilityRowProps = {
  changed?: boolean;
  className?: string;
  description?: string;
  inMenu: boolean;
  layout?: "wide" | "compact";
  onInMenuChange?: (value: boolean) => void;
  onPublicChange?: (value: boolean) => void;
  pageTitle: string;
  /** Publication and menu visibility are independent. Unlisted = public but not in menu. */
  isPublic: boolean;
};

/** Per-page publish review row with independent Public and In menu switches. */
export function PublishVisibilityRow({
  changed = false,
  className,
  description,
  inMenu,
  isPublic,
  layout = "wide",
  onInMenuChange,
  onPublicChange,
  pageTitle,
}: PublishVisibilityRowProps) {
  const state = changed ? "changed" : !isPublic ? "private" : inMenu ? "public" : "unlisted";
  const compact = layout === "compact";
  return (
    <div
      className={cn(
        "flex rounded-md border bg-card px-4 py-3.5",
        compact ? "flex-col gap-3" : "items-center justify-between gap-4",
        changed ? "border-primary bg-muted" : "border-border",
        className,
      )}
      data-layout={layout}
      data-slot="publish-visibility-row"
      data-state={state}
    >
      <div className="flex min-w-0 flex-1 flex-col gap-1">
        <div className="flex items-center gap-2">
          <p className="text-base leading-tight font-semibold text-foreground wrap-anywhere">
            {pageTitle}
          </p>
          {changed ? <Badge>Changes</Badge> : null}
        </div>
        {description ? <p className="text-xs text-muted-foreground">{description}</p> : null}
      </div>
      <div className="flex shrink-0 flex-wrap items-center gap-sm">
        <span className="flex items-center gap-2 text-xs text-muted-foreground">
          Public
          <Switch
            aria-label={`Public: ${pageTitle}`}
            checked={isPublic}
            disabled={!onPublicChange}
            onCheckedChange={onPublicChange}
          />
        </span>
        <span className="flex items-center gap-2 text-xs text-muted-foreground">
          In menu
          <Switch
            aria-label={`In menu: ${pageTitle}`}
            checked={inMenu}
            disabled={!isPublic || !onInMenuChange}
            onCheckedChange={onInMenuChange}
          />
        </span>
      </div>
    </div>
  );
}
