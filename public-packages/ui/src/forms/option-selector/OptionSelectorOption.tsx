"use client";

import { Input } from "../../forms/input";
import { cn } from "../../styles/cn";
import { Label } from "../label";

export type OptionSelectorOptionProps = {
  /** Visible text and accessible name of the option. */
  label: string;
  /** Form value submitted for this option. */
  value: string;
  /** Shared radio name; the parent selector sets it for its group. */
  name: string;
  checked?: boolean;
  className?: string;
  defaultChecked?: boolean;
  /** Unavailable options are shown but cannot be chosen. */
  disabled?: boolean;
  required?: boolean;
  /** Optional colour dot shown beside the label, for example a product colour. */
  swatch?: string;
  onValueChange?: (value: string) => void;
};

/** Present one named choice with a label or swatch. */
export function OptionSelectorOption({
  checked,
  className,
  defaultChecked,
  disabled = false,
  label,
  name,
  onValueChange,
  required,
  swatch,
  value,
}: OptionSelectorOptionProps) {
  return (
    <Label
      className={cn(
        "inline-flex w-32 max-w-full min-w-0 has-disabled:cursor-not-allowed",
        className,
      )}
      data-disabled={disabled || undefined}
      data-slot="product-option"
      unstyled
    >
      <Input
        checked={checked}
        className="peer sr-only"
        defaultChecked={defaultChecked}
        disabled={disabled}
        name={name}
        onChange={(event) => {
          if (event.currentTarget.checked && !disabled) {
            onValueChange?.(value);
          }
        }}
        required={required}
        type="radio"
        unstyled
        value={value}
      />
      <span className="inline-flex min-h-[43px] w-full min-w-0 cursor-pointer items-center justify-center gap-s rounded-lg border border-border bg-card px-sm py-s text-center text-sm leading-5 text-card-foreground transition-[color,border-color,box-shadow] motion-duration-fast peer-checked:border-primary peer-checked:bg-linear-to-b peer-checked:from-primary/20 peer-checked:to-primary/10 peer-checked:shadow-xs peer-focus-visible:-outline-offset-2 peer-focus-visible:outline-2 peer-focus-visible:outline-ring peer-disabled:cursor-not-allowed peer-disabled:border-border peer-disabled:text-muted-foreground">
        {swatch ? (
          <span
            aria-hidden="true"
            className="size-[15px] shrink-0 rounded-full border border-border"
            data-slot="product-option-swatch"
            style={{ backgroundColor: swatch }}
          />
        ) : null}
        <span className="min-w-0 wrap-anywhere">{label}</span>
      </span>
    </Label>
  );
}
