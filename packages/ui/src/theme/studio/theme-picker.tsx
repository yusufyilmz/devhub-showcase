"use client";

import { portfolioThemes } from "@shared/config";

import { Label as LibraryLabel } from "../../forms/label/label";
import { RadioGroup, RadioGroupItem } from "../../forms/radio-group/radio-group";
import { themePickerStyles, themePreviewStyle } from "./styles";
import type { ThemePickerOptions } from "./types";

const isPortfolioTheme = (id: string): id is ThemePickerOptions["value"] =>
  portfolioThemes.some((theme) => theme.id === id);

export function ThemePicker({ value, accent, mode, onChange }: ThemePickerOptions) {
  return (
    <fieldset className={themePickerStyles.element1}>
      <legend>Portfolio theme</legend>
      <RadioGroup
        className={themePickerStyles.element2}
        name="portfolio-theme"
        onValueChange={(id) => isPortfolioTheme(id) && onChange(id)}
        value={value}
      >
        {portfolioThemes.map((theme) => (
          <LibraryLabel
            className={themePickerStyles.element3}
            data-selected={value === theme.id}
            htmlFor={`portfolio-theme-${theme.id}`}
            key={theme.id}
          >
            <span
              aria-hidden="true"
              className={themePickerStyles.element4}
              data-portfolio-theme={theme.id}
              data-theme={mode}
              style={themePreviewStyle(theme.id, accent)}
            >
              <b>Aa. Your story.</b>
              <i />
              <span className={themePickerStyles.element5}>
                <i />
                <i />
              </span>
            </span>
            <RadioGroupItem id={`portfolio-theme-${theme.id}`} value={theme.id} />
            <strong>{theme.name}</strong>
            <span>{theme.description}</span>
          </LibraryLabel>
        ))}
      </RadioGroup>
    </fieldset>
  );
}

export { themePreviewStyle } from "./styles";
