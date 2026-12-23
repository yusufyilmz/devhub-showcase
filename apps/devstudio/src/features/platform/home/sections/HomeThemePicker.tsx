"use client";

import type { CSSProperties } from "react";

import { getMessages, type Locale } from "@internal/config/i18n";
import { type PortfolioAccentId, portfolioThemes } from "@internal/types";
import { ThemeChoices } from "@mystudio/ui/theme-choices";

import { usePreviewTheme } from "./PreviewTheme";

/** Accents offered in the demo; values come from the shared accent table. */
const demoAccents: readonly PortfolioAccentId[] = [
  "cyan",
  "yellow",
  "emerald",
  "magenta",
  "red",
  "indigo",
];

/** The "Aa" tile painted with the theme's own surface, text, radius and display font. */
function sampleStyle({ swatch }: (typeof portfolioThemes)[number]): CSSProperties {
  return {
    background: `rgb(var(--portfolio-surface-${swatch}))`,
    borderColor: `rgb(var(--portfolio-border-${swatch}))`,
    borderRadius: "var(--portfolio-radius)",
    color: `rgb(var(--portfolio-text-${swatch}))`,
    fontFamily: "var(--portfolio-display)",
  };
}

export function HomeThemePicker({ locale = "en" }: { locale?: Locale }) {
  const { themes } = getMessages(locale).home.homeLanding;
  const { accent, setAccent, setTheme, theme } = usePreviewTheme();
  return (
    <div className="grid content-start gap-lg">
      <div className="grid gap-s">
        <h3 className="text-xl font-semibold tracking-tight">{themes.stylesTitle}</h3>
        <p className="text-sm text-muted-foreground">{themes.stylesHint}</p>
      </div>
      <ThemeChoices
        label={themes.stylesTitle}
        onValueChange={setTheme}
        options={themes.styles.flatMap(({ description, id }) => {
          const option = portfolioThemes.find((item) => item.id === id);
          return option
            ? [
                {
                  attributes: { "data-portfolio-theme": option.id },
                  description,
                  label: option.name,
                  sampleStyle: sampleStyle(option),
                  value: option.id,
                },
              ]
            : [];
        })}
        value={theme}
      />
      <div className="grid gap-sm">
        <p className="text-sm text-muted-foreground">{themes.accentLabel}</p>
        <ThemeChoices
          label={themes.accentLabel}
          onValueChange={setAccent}
          options={demoAccents.map((id) => ({
            attributes: { "data-preview-palette": id },
            color: "rgb(var(--portfolio-accent-choice-dark))",
            label: id,
            value: id,
          }))}
          value={accent}
          variant="swatch"
        />
      </div>
    </div>
  );
}
