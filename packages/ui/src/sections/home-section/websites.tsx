import { getMessages, type Locale } from "@shared/i18n";

import { Section } from "../section";
import type { SiteKind } from "./site-preview";
import { HomeWebsitesCarousel } from "./websites-carousel";

export type HomeWebsitesSectionOptions = {
  /** Sample destination per site kind. A kind without one renders without a link. */
  hrefs: Partial<Record<SiteKind, string>>;
  locale?: Locale;
};

export function HomeWebsitesSection({ hrefs, locale = "en" }: HomeWebsitesSectionOptions) {
  const { websites } = getMessages(locale).home.homeLanding;
  return (
    <Section asChild>
      <section
        aria-labelledby="examples-title"
        className="home-container home-examples"
        id="examples"
      >
        <div className="home-section-intro mb-lg grid items-end gap-md md:grid-cols-[3fr_2fr]">
          <div>
            <p className="home-eyebrow">{websites.eyebrow}</p>
            <h2 id="examples-title">
              {websites.title}
              <br />
              <span>{websites.accent}</span>
            </h2>
          </div>
          <p>{websites.description}</p>
        </div>
        <HomeWebsitesCarousel
          cards={websites.cards}
          hrefs={hrefs}
          labels={{
            next: websites.next,
            preview: websites.preview,
            previous: websites.previous,
            showSlide: websites.showSlide,
            template: websites.template,
            view: websites.view,
          }}
        />
      </section>
    </Section>
  );
}
