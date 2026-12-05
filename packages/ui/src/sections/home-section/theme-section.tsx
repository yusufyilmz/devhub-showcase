import { getMessages, type Locale } from "@shared/i18n";

import { Card } from "../../cards";
import { Section } from "../section";
import { PortfolioPreview } from "./portfolio-preview";
import { HomeThemePicker } from "./theme-picker";

/** Live theme demo: named theme styles and accents beside the detailed Portfolio/CV preview. */
export function HomeThemeSection({ locale = "en" }: { locale?: Locale }) {
  const { themes } = getMessages(locale).home.homeLanding;
  return (
    <Section asChild>
      <section aria-labelledby="themes-title" className="home-container home-options" id="themes">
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
          <Card className="home-theme-panel" layout="plain" surface="portfolio">
            <HomeThemePicker locale={locale} />
          </Card>
          <Card className="home-theme-panel" layout="plain" surface="portfolio">
            <PortfolioPreview caption={themes.previewLabel} controls={false} />
            <p className="mt-sm text-xs text-muted-foreground">{themes.note}</p>
          </Card>
        </div>
      </section>
    </Section>
  );
}
