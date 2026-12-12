"use client";

import { cn } from "cn";

import { Button } from "../../actions/button";
import { Chip } from "../../feedback/chip";
import { SearchField } from "../../navigation/search-field";
import { Typography } from "../../typography/typography";

export type SearchFilterToolbarProps = {
  categories?: readonly string[];
  className?: string;
  layout?: "wide" | "compact";
  loading?: boolean;
  onCategoryChange?: (category: string) => void;
  onQueryChange?: (query: string) => void;
  onReset?: () => void;
  query: string;
  resultCount?: number;
  selectedCategory?: string;
  showResultStatus?: boolean;
};

/** Search plus category chips for template, page, app and collection catalogues. */
export function SearchFilterToolbar({
  categories = [],
  className,
  layout = "wide",
  loading = false,
  onCategoryChange,
  onQueryChange,
  onReset,
  query,
  resultCount,
  selectedCategory = categories[0],
  showResultStatus = true,
}: SearchFilterToolbarProps) {
  const activeCategory = categories.includes(selectedCategory ?? "") ? selectedCategory : undefined;
  const hasCategoryFilter = activeCategory !== undefined && activeCategory !== categories[0];
  const filtered = Boolean(query) || hasCategoryFilter;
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
        <SearchField
          aria-label="Search"
          className={layout === "wide" ? "max-w-[310px]" : undefined}
          inputClassName="h-10"
          onChange={(event) => onQueryChange?.(event.target.value)}
          placeholder="Search"
          readOnly={!onQueryChange}
          value={query}
        />
        {categories.length > 0 && (
          <fieldset
            aria-label="Categories"
            className="flex min-w-0 flex-wrap items-center gap-1.5 border-0 p-0"
          >
            {categories.map((category) => (
              <Chip
                key={category}
                label={category}
                onClick={onCategoryChange ? () => onCategoryChange(category) : undefined}
                selected={category === activeCategory}
              />
            ))}
          </fieldset>
        )}
        {filtered && onReset && (
          <Button onClick={onReset} size="sm" variant="ghost">
            Clear
          </Button>
        )}
      </div>
      {showResultStatus && (loading || resultCount !== undefined || hasCategoryFilter) && (
        <Typography
          as="p"
          className="flex gap-2 text-xs text-muted-foreground"
          role="status"
          variant="inherit"
        >
          {loading ? (
            "Searching…"
          ) : (
            <>
              {resultCount !== undefined && <span>{resultCount} matching results</span>}
              {hasCategoryFilter && <span>{activeCategory} filter active</span>}
            </>
          )}
        </Typography>
      )}
    </div>
  );
}
