"use client";

import type { CSSProperties } from "react";

import { ThemeChoices } from "../../pickers/theme-choices/ThemeChoices";
import { type PortfolioAccentId, portfolioThemes } from "../../variables/portfolio-themes";
// Direct imports: the preview barrel re-exports ThemePreviewBlock, which imports this file.
import { useThemePreview } from "../PreviewTheme";
import type { ThemePreviewBlockProps } from "../types";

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

export function ThemeDemoPicker({
  stylesTitle,
  stylesHint,
  accentLabel,
  styles,
  accents = demoAccents,
}: ThemePreviewBlockProps["picker"]) {
  const { accent, setAccent, setTheme, theme } = useThemePreview();
  return (
    <div className="grid content-start gap-lg">
      <div className="grid gap-s">
        <h3 className="text-xl font-semibold tracking-tight">{stylesTitle}</h3>
        <p className="text-sm text-muted-foreground">{stylesHint}</p>
      </div>
      <ThemeChoices
        label={stylesTitle}
        onValueChange={setTheme}
        options={styles.flatMap(({ description, id }) => {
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
        <p className="text-sm text-muted-foreground">{accentLabel}</p>
        <ThemeChoices
          label={accentLabel}
          onValueChange={setAccent}
          options={accents.map((id) => ({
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
