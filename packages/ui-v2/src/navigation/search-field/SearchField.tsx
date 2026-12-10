import type { ComponentProps } from "react";

import { cn } from "cn";
import { Search, X } from "lucide-react";

import { IconButton } from "../../actions/icon-button";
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
        className="pointer-events-none absolute left-(--spacing-sm) size-4 text-muted-foreground"
      />
      <Input
        className="pl-9 pr-9 [&::-webkit-search-cancel-button]:appearance-none"
        type="search"
        value={value}
        {...props}
      />
      {hasValue && onClear ? (
        <IconButton
          aria-label="Clear search"
          className="absolute right-1 text-muted-foreground"
          onClick={onClear}
          size="xs"
          variant="ghost"
        >
          <X />
        </IconButton>
      ) : null}
    </search>
  );
}
