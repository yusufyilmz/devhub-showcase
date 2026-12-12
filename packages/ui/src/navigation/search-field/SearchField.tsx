import type { ComponentProps } from "react";

import { cn } from "cn";
import { Search, X } from "lucide-react";

import { Button } from "../../actions/button";
import { Input } from "../../forms/input";

export type SearchFieldProps = Omit<ComponentProps<"input">, "type" | "size"> & {
  /** Required: the search field needs a name for assistive technology. */
  "aria-label": string;
  /** Shows a clear button while the field has a value. */
  onClear?: () => void;
};

/** A search box with a leading glyph and an optional clear action. */
export function SearchField({ className, onClear, value, ...props }: SearchFieldProps) {
  const hasValue = value !== undefined && value !== "";

  return (
    <search
      className={cn("relative flex w-full min-w-0 items-center", className)}
      data-slot="search-field"
    >
      <Search
        aria-hidden="true"
        className="pointer-events-none absolute left-(--spacing-sm) size-6 text-muted-foreground"
      />
      <Input
        className="pl-[calc(var(--spacing-sm)+1.5rem+var(--spacing-s))] pr-9 [&::-webkit-search-cancel-button]:appearance-none"
        type="search"
        value={value}
        {...props}
      />
      {hasValue && onClear ? (
        <Button
          aria-label="Clear search"
          className="absolute right-1 text-muted-foreground"
          onClick={onClear}
          presentation="icon"
          size="xs"
          variant="ghost"
        >
          <X />
        </Button>
      ) : null}
    </search>
  );
}
