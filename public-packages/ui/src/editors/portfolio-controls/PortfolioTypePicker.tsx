"use client";

import { Label } from "../../forms/label";
import { RadioGroup, RadioGroupItem } from "../../forms/radio-group";
import { cn } from "../../styles/cn";
import { portfolioTypePickerStyles } from "./styles";
import type { PortfolioTypePickerProps } from "./types";
export function PortfolioTypePicker<Id extends string>({
  options,
  value,
  onChange,
  legend = "Choose your portfolio layout",
  description = "The same information, presented your way. You can change this later without losing your content.",
  className,
}: PortfolioTypePickerProps<Id>) {
  return (
    <fieldset className={cn(portfolioTypePickerStyles.fieldset, className)}>
      <legend>{legend}</legend>
      <p>{description}</p>
      <RadioGroup
        className={portfolioTypePickerStyles.options}
        name="portfolio-type"
        onValueChange={(id) => {
          const option = options.find((item) => item.id === id);
          if (option) onChange(option.id);
        }}
        value={value}
      >
        {options.map((type) => (
          <Label
            className={portfolioTypePickerStyles.option}
            data-selected={value === type.id}
            key={type.id}
          >
            <RadioGroupItem value={type.id} />
            <span
              aria-hidden="true"
              className={portfolioTypePickerStyles.preview}
              data-type={type.id}
            >
              <span className={portfolioTypePickerStyles.previewTitle} />
              <span className={portfolioTypePickerStyles.previewSubtitle} />
              <span className={portfolioTypePickerStyles.previewGrid}>
                <i />
                <i />
                <i />
              </span>
            </span>
            <strong>{type.name}</strong>
            <span>{type.description}</span>
            <small>{type.audience}</small>
          </Label>
        ))}
      </RadioGroup>
    </fieldset>
  );
}
