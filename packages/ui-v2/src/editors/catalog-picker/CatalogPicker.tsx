import { type ReactNode, useId } from "react";

import { cn } from "cn";

import { Button } from "../../actions/button";
import { Input } from "../../forms/input";

export type CatalogPickerViewport = "wide" | "compact" | "desktop" | "mobile" | "auto";

export type CatalogPickerProps = {
  heading?: ReactNode;
  filterLabel: string;
  query: string;
  onQueryChange?: (query: string) => void;
  /** The selectable result rows supplied by the catalog owner. */
  children?: ReactNode;
  preview?: ReactNode;
  previewNote?: string;
  emptyMessage?: ReactNode;
  state?: "results" | "empty";
  viewport?: CatalogPickerViewport;
  className?: string;
};

export function CatalogPicker({
  heading,
  filterLabel,
  query,
  onQueryChange,
  children,
  preview,
  previewNote,
  emptyMessage = "No matches.",
  state = "results",
  viewport = "auto",
  className,
}: CatalogPickerProps) {
  const filterId = useId();
  const isCompact = viewport === "compact" || viewport === "mobile";
  return (
    <section
      className={cn(
        "@container grid min-w-0 gap-md rounded-xl border border-border bg-card p-md text-card-foreground",
        className,
      )}
      data-slot="catalog-picker"
      data-state={state}
      data-viewport={viewport}
    >
      {heading}
      <div className="grid min-w-0 gap-xs">
        <label className="text-sm font-medium" htmlFor={filterId}>
          {filterLabel}
        </label>
        <Input
          id={filterId}
          onChange={(event) => onQueryChange?.(event.target.value)}
          readOnly={!onQueryChange}
          type="search"
          value={query}
        />
      </div>
      {state === "empty" ? (
        <div className="grid justify-items-start gap-sm rounded-lg border border-border p-md">
          <div className="text-sm text-muted-foreground" role="status">
            {emptyMessage}
          </div>
          {query && onQueryChange && (
            <Button onClick={() => onQueryChange("")} size="sm" type="button" variant="outline">
              Clear filter
            </Button>
          )}
        </div>
      ) : (
        <div
          className={cn(
            "grid min-w-0 gap-md",
            !isCompact && preview && "@min-[40rem]:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]",
          )}
        >
          <div className="grid min-w-0 content-start gap-s">{children}</div>
          {preview && (
            <div className="grid min-w-0 content-start gap-sm rounded-lg border border-border bg-background p-sm">
              {preview}
              {previewNote && <p className="text-xs text-muted-foreground">{previewNote}</p>}
            </div>
          )}
        </div>
      )}
    </section>
  );
}
