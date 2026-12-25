"use client";

import { useId } from "react";

import { cn } from "../../styles/cn";
import { Typography } from "../../typography/typography";
import { OptionSelectorOption, type OptionSelectorOptionProps } from "./OptionSelectorOption";

export type OptionSelectorItem = {
  value: string;
  label: string;
  /** Colour dot, used only by the `swatches` variant. */
  swatch?: string;
  /** Unavailable options are shown but cannot be chosen. */
  disabled?: boolean;
};

export type OptionSelectorProps = {
  /** Group legend, such as "Finish" or "Delivery date". */
  label: string;
  description?: string;
  options: readonly OptionSelectorItem[];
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

/** Choose one option from a group of pills or swatches. */
export function OptionSelector({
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
}: OptionSelectorProps) {
  const id = useId();
  const descriptionId = description ? `${id}-description` : undefined;
  const selection = value ?? defaultValue;
  const controlled = value !== undefined;
  const groupName = name ?? id;

  return (
    <fieldset
      aria-describedby={descriptionId}
      className={cn("m-0 grid w-full max-w-110 min-w-0 gap-s border-0 p-0", className)}
      data-slot="product-option-selector"
      disabled={disabled}
    >
      <legend className="p-0 text-sm leading-tight font-semibold text-foreground">{label}</legend>
      {description ? (
        <Typography
          as="p"
          className="text-xs leading-4.5 text-muted-foreground"
          id={descriptionId}
          variant="inherit"
        >
          {description}
        </Typography>
      ) : null}
      <div className="flex flex-wrap gap-s">
        {options.map((option) => {
          const optionProps: OptionSelectorOptionProps = {
            disabled: option.disabled,
            label: option.label,
            name: groupName,
            onValueChange,
            required,
            swatch: variant === "swatches" ? option.swatch : undefined,
            value: option.value,
          };
          return controlled ? (
            <OptionSelectorOption
              {...optionProps}
              checked={selection === option.value}
              key={option.value}
            />
          ) : (
            <OptionSelectorOption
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
