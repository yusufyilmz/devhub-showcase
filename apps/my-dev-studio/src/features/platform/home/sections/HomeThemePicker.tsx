"use client";

import type { CSSProperties } from "react";

import { getMessages, type Locale } from "@internal/config/i18n";
import {
  getPortfolioThemeVariables,
  getThemePalette,
  type PortfolioAccentId,
  portfolioAccents,
  portfolioThemes,
} from "@internal/types";
import { ThemeChoices } from "@mydevstudio/ui/theme-choices";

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

const rgb = (value: string) => `rgb(${value.replaceAll(" ", ", ")})`;

/** The "Aa" tile painted with the theme's own surface, text, radius and display font. */
function sampleStyle(theme: (typeof portfolioThemes)[number]): CSSProperties {
  const { id } = theme;
  const palette = getThemePalette(id, theme.swatch);
  const variables = getPortfolioThemeVariables(id);
  return {
    background: rgb(palette.surface),
    borderColor: rgb(palette.border),
    borderRadius: variables["--portfolio-radius"],
    color: rgb(palette.text),
    fontFamily: variables["--portfolio-display"],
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
            color: rgb(portfolioAccents[id].dark),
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
