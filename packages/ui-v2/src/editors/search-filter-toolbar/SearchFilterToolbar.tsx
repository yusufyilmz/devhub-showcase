"use client";

import { cn } from "cn";
import { Search } from "lucide-react";

import { Button } from "../../actions/button";
import { Chip } from "../../feedback/chip";
import { Input } from "../../forms/input";

export type SearchFilterToolbarProps = {
  categories: readonly string[];
  className?: string;
  layout?: "wide" | "compact";
  loading?: boolean;
  onCategoryChange?: (category: string) => void;
  onQueryChange?: (query: string) => void;
  onReset?: () => void;
  query: string;
  resultCount?: number;
  selectedCategory: string;
};

/** Search plus category chips for template, page, app and collection catalogues. */
export function SearchFilterToolbar({
  categories,
  className,
  layout = "wide",
  loading = false,
  onCategoryChange,
  onQueryChange,
  onReset,
  query,
  resultCount,
  selectedCategory,
}: SearchFilterToolbarProps) {
  const filtered = Boolean(query) || selectedCategory !== categories[0];
  const state = loading ? "loading" : filtered ? "filtered" : "idle";
  return (
    <div
      aria-busy={loading || undefined}
      className={cn("flex flex-col gap-3 rounded-md border border-border bg-card p-4", className)}
      data-layout={layout}
      data-slot="search-filter-toolbar"
      data-state={state}
    >
      <div
        className={cn("flex gap-3.5", layout === "compact" ? "flex-col" : "flex-wrap items-center")}
      >
        <div className={cn("relative", layout === "compact" ? "w-full" : "w-full max-w-[310px]")}>
          <Search
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-foreground"
          />
          <Input
            aria-label="Search"
            className="h-10 pl-9"
            onChange={(event) => onQueryChange?.(event.target.value)}
            placeholder="Search"
            readOnly={!onQueryChange}
            type="search"
            value={query}
          />
        </div>
        <div className="flex flex-wrap items-center gap-1.5">
          {categories.map((category) => (
            <Chip
              key={category}
              label={category}
              onClick={onCategoryChange ? () => onCategoryChange(category) : undefined}
              selected={category === selectedCategory}
            />
          ))}
          {filtered && onReset ? (
            <Button onClick={onReset} size="sm" variant="ghost">
              Clear
            </Button>
          ) : null}
        </div>
      </div>
      <p className="flex gap-2 text-xs text-muted-foreground" role="status">
        {loading ? (
          "Searching…"
        ) : (
          <>
            {resultCount !== undefined ? <span>{resultCount} matching results</span> : null}
            {filtered && selectedCategory !== categories[0] ? (
              <span>{selectedCategory} filter active</span>
            ) : null}
          </>
        )}
      </p>
    </div>
  );
}
