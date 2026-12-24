"use client";

import { Search, X } from "lucide-react";

import { Button } from "../../actions/button";
import { Chip } from "../../feedback/chip";
import { Input, type InputFieldProps } from "../../forms/input";
import { cn } from "../../styles/cn";
import { Typography } from "../../typography/typography";

export type SearchBarProps = Omit<InputFieldProps, "onReset" | "textarea" | "type" | "unstyled"> & {
  /** The first category represents unfiltered results. */
  categories?: readonly string[];
  selectedCategory?: string;
  onCategoryChange?: (category: string) => void;
  /** Wide and compact frame the search controls. Omit for a standalone field. */
  layout?: "wide" | "compact";
  /** Reset the controlled value and category together. */
  onReset?: () => void;
  loading?: boolean;
  resultCount?: number;
  showResultStatus?: boolean;
  /** Required: the search field needs a name for assistive technology. */
  "aria-label": string;
  /** Shows a clear button while the field has a value. */
  onClear?: () => void;
  /** Accessible name of the clear button. */
  clearLabel?: string;
  /** Styles the input without changing the enclosing search region. */
  inputClassName?: string;
};

/** Search with optional category filters, reset and live result status. */
export function SearchBar({
  categories,
  selectedCategory,
  onCategoryChange,
  layout,
  onReset,
  loading,
  resultCount,
  showResultStatus = true,
  className,
  inputClassName,
  onClear,
  value,
  ...props
}: SearchBarProps) {
  const framed = Boolean(
    layout || categories || onReset || loading !== undefined || resultCount !== undefined,
  );
  const activeCategory =
    selectedCategory && categories?.includes(selectedCategory) ? selectedCategory : categories?.[0];
  const hasCategoryFilter = activeCategory !== categories?.[0];
  const filtered = Boolean(value) || hasCategoryFilter;
  const compact = layout === "compact";
  return (
    <search
      aria-busy={loading || undefined}
      aria-label={framed ? props["aria-label"] : undefined}
      className={cn(
        "flex w-full min-w-0",
        framed
          ? "flex-col gap-3 rounded-md border border-border bg-card p-4 shadow-xs"
          : "relative items-center",
        className,
      )}
      data-layout={framed ? (layout ?? "wide") : undefined}
      data-slot="search-bar"
      data-state={loading ? "loading" : filtered ? "filtered" : "idle"}
    >
      <div
        className={
          framed ? cn("flex gap-3.5", compact ? "flex-col" : "flex-wrap items-center") : "contents"
        }
      >
        <SearchInput
          {...props}
          framed={framed}
          inputClassName={inputClassName}
          layout={layout}
          onClear={onClear}
          value={value}
        />
        {categories && categories.length > 0 && (
          <fieldset
            aria-label="Categories"
            className="flex min-w-0 flex-wrap items-center gap-1.5 border-0 p-0"
          >
            {categories.map((category) => (
              <Chip
                key={category}
                label={category}
                onClick={
                  onCategoryChange && !props.disabled ? () => onCategoryChange(category) : undefined
                }
                selected={category === activeCategory}
              />
            ))}
          </fieldset>
        )}
        {filtered && onReset && (
          <Button disabled={props.disabled} onClick={onReset} size="sm" variant="ghost">
            Clear
          </Button>
        )}
      </div>
      {showResultStatus && (
        <ResultStatus
          loading={loading}
          resultCount={resultCount}
          selectedCategory={hasCategoryFilter ? activeCategory : undefined}
        />
      )}
    </search>
  );
}

function SearchInput({
  framed,
  layout,
  inputClassName,
  onClear,
  clearLabel = "Clear search",
  value,
  ...props
}: SearchBarProps & { framed: boolean }) {
  const showClear = Boolean(value && onClear && !props.disabled && !props.readOnly);

  return (
    <div
      className={cn(
        "relative flex w-full min-w-0 items-center",
        framed && layout !== "compact" && "max-w-[310px]",
      )}
    >
      <Input
        className={cn(
          "[&::-webkit-search-cancel-button]:appearance-none",
          framed && "h-10",
          showClear && "pe-9",
          inputClassName,
        )}
        icon={<Search />}
        type="search"
        value={value}
        {...props}
      />
      {showClear ? (
        <Button
          aria-label={clearLabel}
          className="absolute end-1 text-muted-foreground"
          onClick={onClear}
          presentation="icon"
          size="xs"
          variant="ghost"
        >
          <X />
        </Button>
      ) : null}
    </div>
  );
}

function ResultStatus({
  loading,
  resultCount,
  selectedCategory,
}: Pick<SearchBarProps, "loading" | "resultCount" | "selectedCategory">) {
  if (!loading && resultCount === undefined && !selectedCategory) return null;
  return (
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
          {resultCount !== undefined && (
            <span>
              {resultCount} matching {resultCount === 1 ? "result" : "results"}
            </span>
          )}
          {selectedCategory && <span>{selectedCategory} filter active</span>}
        </>
      )}
    </Typography>
  );
}
