"use client";

import { cn } from "cn";

import { productOptionStyles } from "./styles";
import type { ProductOptionProps } from "./types";

export function ProductOption({
  checked,
  className,
  defaultChecked,
  disabled,
  label,
  name,
  onValueChange,
  required,
  swatch,
  value,
}: ProductOptionProps) {
  return (
    <label className={cn(productOptionStyles.label, className)}>
      <input
        checked={checked}
        className="peer sr-only"
        defaultChecked={defaultChecked}
        disabled={disabled}
        name={name}
        onChange={(event) => {
          if (event.currentTarget.checked && !event.currentTarget.matches(":disabled")) {
            onValueChange?.(value);
          }
        }}
        required={required}
        type="radio"
        value={value}
      />
      <span className={productOptionStyles.surface}>
        {swatch && (
          <span
            aria-hidden="true"
            className={productOptionStyles.swatch}
            style={{ backgroundColor: swatch }}
          />
        )}
        <span className="min-w-0 wrap-anywhere">{label}</span>
      </span>
    </label>
  );
}
