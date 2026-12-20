import "./home.css";

import { getMessages, type Locale } from "@internal/config/i18n";
import { Card } from "@mydevstudio/ui/card";
import { Section } from "@mydevstudio/ui/section";

import { HomeThemePicker } from "./HomeThemePicker";
import { PortfolioPreview } from "./PortfolioPreview";

/** Live theme demo: named theme styles and accents beside the detailed Portfolio/CV preview. */
export function HomeThemeSection({ locale = "en" }: { locale?: Locale }) {
  const { themes } = getMessages(locale).home.homeLanding;
  return (
    <Section
      aria-labelledby="themes-title"
      className="max-w-none gap-0 p-0 home-container home-options"
      id="themes"
    >
      <div className="home-section-intro mb-lg grid items-end gap-md md:grid-cols-[3fr_2fr]">
        <div>
          <p className="home-eyebrow">{themes.eyebrow}</p>
          <h2 id="themes-title">
            {themes.title} <span>{themes.accent}</span>
          </h2>
        </div>
        <p>{themes.description}</p>
      </div>
      <div className="grid items-start gap-lg lg:grid-cols-[minmax(0,5fr)_minmax(0,8fr)]">
        <Card className="home-theme-panel" layout="custom">
          <HomeThemePicker locale={locale} />
        </Card>
        <Card className="home-theme-panel" layout="custom">
          <PortfolioPreview caption={themes.previewLabel} controls={false} />
          <p className="mt-sm text-xs text-muted-foreground">{themes.note}</p>
        </Card>
      </div>
    </Section>
  );
}
