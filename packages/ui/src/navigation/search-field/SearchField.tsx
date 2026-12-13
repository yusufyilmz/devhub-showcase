import { cn } from "cn";
import { Search, X } from "lucide-react";

import { Button } from "../../actions/button";
import { Input, type InputFieldProps } from "../../forms/input/input";

export type SearchFieldProps = Omit<InputFieldProps, "textarea" | "type" | "unstyled"> & {
  /** Required: the search field needs a name for assistive technology. */
  "aria-label": string;
  /** Shows a clear button while the field has a value. */
  onClear?: () => void;
  /** Styles the input without changing the enclosing search region. */
  inputClassName?: string;
};

/** A search box with a leading glyph and an optional clear action. */
export function SearchField({
  className,
  inputClassName,
  onClear,
  value,
  ...props
}: SearchFieldProps) {
  const showClear = Boolean(value && onClear && !props.disabled && !props.readOnly);

  return (
    <search
      className={cn("relative flex w-full min-w-0 items-center", className)}
      data-slot="search-field"
    >
      <Input
        className={cn(
          "[&::-webkit-search-cancel-button]:appearance-none",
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
          aria-label="Clear search"
          className="absolute end-1 text-muted-foreground"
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
