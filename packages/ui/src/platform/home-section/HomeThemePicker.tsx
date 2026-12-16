"use client";

import type { CSSProperties } from "react";

import { getMessages, type Locale } from "@shared/i18n";
import {
  getPortfolioThemeVariables,
  getThemePalette,
  type PortfolioAccentId,
  type PortfolioTheme,
  portfolioAccents,
  portfolioThemes,
} from "@shared/types";

import { ToggleGroup, ToggleGroupItem } from "../../actions/toggle-group";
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
function sampleStyle(id: PortfolioTheme): CSSProperties {
  const theme = portfolioThemes.find((item) => item.id === id);
  const palette = getThemePalette(id, theme?.swatch ?? "dark");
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
      <ToggleGroup
        aria-label={themes.stylesTitle}
        className="grid w-full grid-cols-1 gap-sm border-0 bg-transparent p-0 sm:grid-cols-2"
        onValueChange={(next) => next && setTheme(next as PortfolioTheme)}
        type="single"
        value={theme}
      >
        {themes.styles.map(({ description, id }) => {
          const name = portfolioThemes.find((item) => item.id === id)?.name ?? id;
          return (
            <ToggleGroupItem aria-label={name} className="home-theme-option" key={id} value={id}>
              <span
                aria-hidden="true"
                className="home-theme-sample"
                style={sampleStyle(id as PortfolioTheme)}
              >
                Aa
              </span>
              <span className="grid gap-0.5 text-left">
                <strong>{name}</strong>
                <small>{description}</small>
              </span>
            </ToggleGroupItem>
          );
        })}
      </ToggleGroup>
      <div className="grid gap-sm">
        <p className="text-sm text-muted-foreground">{themes.accentLabel}</p>
        <ToggleGroup
          aria-label={themes.accentLabel}
          className="flex flex-wrap gap-sm border-0 bg-transparent p-0"
          onValueChange={(next) => next && setAccent(next as PortfolioAccentId)}
          type="single"
          value={accent}
        >
          {demoAccents.map((id) => (
            <ToggleGroupItem
              aria-label={id}
              className="home-accent-swatch"
              key={id}
              style={{ background: rgb(portfolioAccents[id].dark) }}
              value={id}
            />
          ))}
        </ToggleGroup>
      </div>
    </div>
  );
}
