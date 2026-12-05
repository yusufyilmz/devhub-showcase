"use client";

import { cn } from "cn";

import { portfolioTypes } from "@shared/config";
import { Label as LibraryLabel } from "@shared/ui/label";
import { RadioGroup, RadioGroupItem } from "@shared/ui/radio-group";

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
    <fieldset className={cn(portfolioTypePickerStyles.element1, className)}>
      <legend>{legend}</legend>
      <p>{description}</p>
      <RadioGroup
        className={portfolioTypePickerStyles.element2}
        name="portfolio-type"
        onValueChange={(id) => isPortfolioType(id) && onChange(id)}
        value={value}
      >
        {portfolioTypes.map((type) => (
          <LibraryLabel
            className={portfolioTypePickerStyles.element3}
            data-selected={value === type.id}
            key={type.id}
          >
            <RadioGroupItem value={type.id} />
            <span
              aria-hidden="true"
              className={portfolioTypePickerStyles.element4}
              data-type={type.id}
            >
              <span className={portfolioTypePickerStyles.element5} />
              <span className={portfolioTypePickerStyles.element6} />
              <span className={portfolioTypePickerStyles.element7}>
                <i />
                <i />
                <i />
              </span>
            </span>
            <strong>{type.name}</strong>
            <span>{type.description}</span>
            <small>{type.audience}</small>
          </LibraryLabel>
        ))}
      </RadioGroup>
    </fieldset>
  );
}
