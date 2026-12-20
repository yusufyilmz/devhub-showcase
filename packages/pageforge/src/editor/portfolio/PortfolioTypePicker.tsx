"use client";

import { cn } from "cn";

import { portfolioTypes } from "@internal/types";
import { Label } from "@mydevstudio/ui/label";
import { RadioGroup, RadioGroupItem } from "@mydevstudio/ui/radio-group";

import { portfolioTypePickerStyles } from "./styles";
import type { PortfolioTypePickerOptions } from "./types";

const isPortfolioType = (id: string): id is PortfolioTypePickerOptions["value"] =>
  portfolioTypes.some((type) => type.id === id);

export function PortfolioTypePicker({
  value,
  onChange,
  legend = "Choose your portfolio layout",
  description = "The same information, presented your way. You can change this later without losing your content.",
  className,
}: PortfolioTypePickerOptions) {
  return (
    <fieldset className={cn(portfolioTypePickerStyles.fieldset, className)}>
      <legend>{legend}</legend>
      <p>{description}</p>
      <RadioGroup
        className={portfolioTypePickerStyles.options}
        name="portfolio-type"
        onValueChange={(id) => isPortfolioType(id) && onChange(id)}
        value={value}
      >
        {portfolioTypes.map((type) => (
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
