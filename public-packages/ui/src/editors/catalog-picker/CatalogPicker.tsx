import { type ComponentProps, type ComponentPropsWithoutRef, type ReactNode, useId } from "react";

import { Button } from "../../actions/button";
import { Label } from "../../forms/label";
import { SearchBar } from "../../navigation/search-bar";
import { cn } from "../../styles/cn";
import { Typography } from "../../typography/typography";

export type CatalogPickerViewport = "wide" | "compact" | "desktop" | "mobile" | "auto";

export type CatalogPickerProps = ComponentPropsWithoutRef<"section"> & {
  heading?: ReactNode;
  filterLabel: string;
  query: string;
  onQueryChange?: (query: string) => void;
  /** The selectable result rows supplied by the catalog owner. */
  children?: ReactNode;
  preview?: ReactNode;
  previewHeader?: ReactNode;
  previewNote?: string;
  previewProps?: Pick<ComponentProps<"section">, "aria-label" | "className" | "id" | "ref">;
  footer?: ReactNode;
  emptyMessage?: ReactNode;
  resultsLabel?: string;
  showClearFilter?: boolean;
  state?: "results" | "empty";
  viewport?: CatalogPickerViewport;
};

/** Filter a catalog and preview an entry before adding it. */
export function CatalogPicker({
  heading,
  filterLabel,
  query,
  onQueryChange,
  children,
  preview,
  previewHeader,
  previewNote,
  previewProps,
  footer,
  emptyMessage = "No matches.",
  resultsLabel,
  showClearFilter = true,
  state = "results",
  viewport = "auto",
  className,
  ...sectionProps
}: CatalogPickerProps) {
  const filterId = useId();
  const isCompact = viewport === "compact" || viewport === "mobile";
  return (
    <section
      {...sectionProps}
      className={cn(
        "@container grid min-w-0 gap-md rounded-xl border border-border bg-card p-md text-card-foreground",
        className,
      )}
      data-slot="catalog-picker"
      data-state={state}
      data-viewport={viewport}
    >
      {heading}
      <div
        className={cn(
          "grid min-w-0 gap-md",
          !isCompact && preview && "@min-[40rem]:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]",
        )}
        data-slot="catalog-picker-layout"
      >
        <div className="grid min-w-0 content-start gap-s" data-slot="catalog-picker-controls">
          <div className="grid min-w-0 gap-xs" data-slot="catalog-picker-filter">
            <Label className="text-sm font-medium" htmlFor={filterId} unstyled>
              {filterLabel}
            </Label>
            <SearchBar
              aria-label={filterLabel}
              id={filterId}
              onChange={(event) => onQueryChange?.(event.target.value)}
              readOnly={!onQueryChange}
              value={query}
            />
          </div>
          <fieldset
            aria-label={resultsLabel}
            className="grid min-w-0 content-start gap-s border-0 p-0"
            data-slot="catalog-picker-results"
          >
            {state === "empty" ? (
              <div
                className="grid justify-items-start gap-sm rounded-lg border border-border p-md"
                data-slot="catalog-picker-empty"
              >
                <div className="text-sm text-muted-foreground" role="status">
                  {emptyMessage}
                </div>
                {showClearFilter && query && onQueryChange && (
                  <Button
                    onClick={() => onQueryChange("")}
                    size="sm"
                    type="button"
                    variant="outline"
                  >
                    Clear filter
                  </Button>
                )}
              </div>
            ) : (
              children
            )}
          </fieldset>
        </div>
        {preview && (
          <section
            {...previewProps}
            className={cn(
              "grid min-w-0 content-start gap-sm rounded-lg border border-border bg-background p-sm",
              previewProps?.className,
            )}
            data-slot="catalog-picker-preview"
          >
            {previewHeader}
            {preview}
            {previewNote && (
              <Typography as="p" className="text-xs text-muted-foreground" variant="inherit">
                {previewNote}
              </Typography>
            )}
          </section>
        )}
      </div>
      {footer}
    </section>
  );
}
