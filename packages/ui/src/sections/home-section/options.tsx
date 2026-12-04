import "./examples.css";

import type { CSSProperties } from "react";

import {
  cvLayouts,
  getPortfolioThemeVariables,
  getThemePalette,
  type PortfolioAccentId,
  portfolioAccents,
  portfolioThemes,
} from "@shared/config";
import { getMessages, type Locale } from "@shared/i18n";

import { Card } from "../../cards";
import registry from "../../registry/components.json";
import { Section } from "../section";
import { homeOptionsSectionClassName, optionsStyles } from "./styles";

function themeSampleStyle(id: string): CSSProperties {
  const theme = portfolioThemes.find((item) => item.id === id);
  if (!theme) return {};
  const palette = getThemePalette(theme.id, theme.swatch);
  const variables = getPortfolioThemeVariables(theme.id);
  const channel = (value: string) => `rgb(${value.replaceAll(" ", ", ")})`;
  return {
    background: channel(palette.surface),
    borderRadius: variables["--portfolio-radius"],
    color: channel(palette.text),
    fontFamily: variables["--portfolio-display"],
  };
}

function themeSwatchStyle(id: string): CSSProperties | undefined {
  if (id === "white") return { background: "#f7f8fb", color: "#192a3d" };
  const accent = portfolioAccents[id as PortfolioAccentId];
  if (!accent) return undefined;
  return { background: `rgb(${accent.light.replaceAll(" ", ", ")})`, color: "#f7f8fb" };
}

export function HomeOptionsSection({ locale = "en" }: { locale?: Locale }) {
  const { attributes, presets } = registry.themes;
  const { homeOptionsSection } = getMessages(locale).home;
  return (
    <Section asChild>
      <section aria-labelledby="options-title" className={optionsStyles.element1}>
        <div className={optionsStyles.element2}>
          <p className={optionsStyles.element3}>{homeOptionsSection.eyebrow}</p>
          <h2 id="options-title">
            {homeOptionsSection.title1}
            <br />
            <span>{homeOptionsSection.title2}</span>
          </h2>
          <p>{homeOptionsSection.description}</p>
        </div>
        <div className={optionsStyles.element4}>
          <Card layout="plain" surface="portfolio">
            <h3>{homeOptionsSection.themeTitle}</h3>
            <p>{homeOptionsSection.themeDescription}</p>
            <ul className={optionsStyles.element5}>
              {presets.map((theme) => (
                <li key={theme.id}>
                  <span
                    aria-hidden="true"
                    className={homeOptionsSectionClassName(theme.id)}
                    style={themeSampleStyle(theme.id)}
                  >
                    Aa
                  </span>
                  <span>
                    <b>{theme.name}</b>
                    <small>{theme.description}</small>
                  </span>
                </li>
              ))}
            </ul>
            <h4 className="mt-6 text-sm font-semibold">{homeOptionsSection.paletteColors}</h4>
            <ul aria-label={homeOptionsSection.paletteColors} className={optionsStyles.element5}>
              {attributes.brand.map((color) => (
                <li key={color}>
                  <span
                    aria-hidden="true"
                    className="home-theme-swatch"
                    style={themeSwatchStyle(color)}
                  >
                    Aa
                  </span>
                  <b className="capitalize">{color}</b>
                </li>
              ))}
            </ul>
          </Card>
          <Card layout="plain" surface="portfolio">
            <h3>{homeOptionsSection.cvTitle}</h3>
            <p>{homeOptionsSection.cvDescription}</p>
            <ul className={optionsStyles.element6}>
              {cvLayouts.map((layout) => (
                <li key={layout.id}>
                  <b>{layout.name}</b>
                  <span>{layout.description}</span>
                </li>
              ))}
            </ul>
            <div className={optionsStyles.element7}>
              <span className={optionsStyles.element8}>{homeOptionsSection.languageBadge}</span>
              <h3>{homeOptionsSection.languageTitle}</h3>
              <p>{homeOptionsSection.languageDescription}</p>
            </div>
          </Card>
        </div>
      </section>
    </Section>
  );
}
