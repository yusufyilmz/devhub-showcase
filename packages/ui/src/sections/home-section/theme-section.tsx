import { getMessages, type Locale } from "@shared/i18n";

import { Section } from "../section";
import { PortfolioPreview } from "./portfolio-preview";

/** Live theme demo: the detailed Portfolio/CV preview with real themes and accents. */
export function HomeThemeSection({ locale = "en" }: { locale?: Locale }) {
  const { themes } = getMessages(locale).home.homeLanding;
  return (
    <Section asChild>
      <section aria-labelledby="themes-title" className="home-container home-options" id="themes">
        <div className="home-section-intro mb-lg grid items-end gap-md md:grid-cols-[3fr_2fr]">
          <div>
            <p className="home-eyebrow">{themes.eyebrow}</p>
            <h2 id="themes-title">
              {themes.title}
              <br />
              <span>{themes.accent}</span>
            </h2>
          </div>
          <p>{themes.description}</p>
        </div>
        <div className="mx-auto max-w-[880px]">
          <PortfolioPreview />
        </div>
      </section>
    </Section>
  );
}
