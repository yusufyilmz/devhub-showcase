"use client";

import { useId } from "react";

import { cn } from "cn";

import { ProductOption, type ProductOptionProps } from "../product-option";

export type ProductOptionItem = {
  value: string;
  label: string;
  /** Colour dot, used only by the `swatches` variant. */
  swatch?: string;
  /** Unavailable options are shown but cannot be chosen. */
  disabled?: boolean;
};

export type ProductOptionSelectorProps = {
  /** Group legend, such as "Colour". */
  label: string;
  description?: string;
  options: readonly ProductOptionItem[];
  /** `pills` shows text only; `swatches` adds each option's colour dot. */
  variant?: "pills" | "swatches";
  name?: string;
  value?: string;
  defaultValue?: string;
  disabled?: boolean;
  required?: boolean;
  className?: string;
  onValueChange?: (value: string) => void;
};

export function ProductOptionSelector({
  className,
  defaultValue,
  description,
  disabled = false,
  label,
  name,
  onValueChange,
  options,
  required,
  value,
  variant = "pills",
}: ProductOptionSelectorProps) {
  const id = useId();
  const descriptionId = description ? `${id}-description` : undefined;
  const selection = value ?? defaultValue;
  const controlled = value !== undefined;
  const groupName = name ?? id;

  return (
    <fieldset
      aria-describedby={descriptionId}
      className={cn("m-0 grid w-full max-w-110 min-w-0 gap-(--spacing-s) border-0 p-0", className)}
      data-slot="product-option-selector"
      disabled={disabled}
    >
      <legend className="p-0 text-sm leading-tight font-semibold text-foreground">{label}</legend>
      {description ? (
        <p className="text-xs leading-[18px] text-muted-foreground" id={descriptionId}>
          {description}
        </p>
      ) : null}
      <div className="flex flex-wrap gap-(--spacing-s)">
        {options.map((option) => {
          const optionProps: ProductOptionProps = {
            disabled: option.disabled,
            label: option.label,
            name: groupName,
            onValueChange,
            required,
            swatch: variant === "swatches" ? option.swatch : undefined,
            value: option.value,
          };
          return controlled ? (
            <ProductOption
              {...optionProps}
              checked={selection === option.value}
              key={option.value}
            />
          ) : (
            <ProductOption
              {...optionProps}
              defaultChecked={selection === option.value}
              key={option.value}
            />
          );
        })}
      </div>
    </fieldset>
  );
}
