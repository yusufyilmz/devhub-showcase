"use client";

import { useId } from "react";

import { cn } from "cn";

import { ProductOption } from "./ProductOption";
import { productOptionSelectorStyles } from "./styles";
import type { ProductOptionSelectorProps } from "./types";

export function ProductOptionSelector({
  className,
  defaultValue,
  description,
  disabled,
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

  return (
    <div className={cn(productOptionSelectorStyles.panel, className)}>
      <fieldset
        aria-describedby={descriptionId}
        className={productOptionSelectorStyles.group}
        disabled={disabled}
      >
        <legend className={productOptionSelectorStyles.label}>{label}</legend>
        {description && (
          <p className={productOptionSelectorStyles.description} id={descriptionId}>
            {description}
          </p>
        )}
        <div className={productOptionSelectorStyles.options}>
          {options.map((option) => (
            <ProductOption
              {...option}
              checked={controlled ? selection === option.value : undefined}
              defaultChecked={controlled ? undefined : selection === option.value}
              key={option.value}
              name={name ?? id}
              onValueChange={onValueChange}
              required={required}
              swatch={variant === "swatches" ? option.swatch : undefined}
            />
          ))}
        </div>
      </fieldset>
    </div>
  );
}
