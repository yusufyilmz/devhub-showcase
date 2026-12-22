import "./home.css";

import { getMessages, type Locale } from "@internal/config/i18n";
import { Eyebrow } from "@mystudio/ui/eyebrow";
import { Section } from "@mystudio/ui/section";

import type { SiteKind } from "./ExampleSite";
import { HomeWebsitesCarousel } from "./HomeWebsitesCarousel";
import { homeEyebrowClass } from "./styles";

export type HomeWebsitesSectionOptions = {
  /** Sample destination per site kind. A kind without one renders without a link. */
  hrefs: Partial<Record<SiteKind, string>>;
  locale?: Locale;
};

export function HomeWebsitesSection({ hrefs, locale = "en" }: HomeWebsitesSectionOptions) {
  const { websites } = getMessages(locale).home.homeLanding;
  return (
    <Section
      aria-labelledby="examples-title"
      className="max-w-none gap-0 p-0 home-container home-examples"
      id="examples"
    >
      <div className="home-section-intro mb-lg grid items-end gap-md md:grid-cols-[3fr_2fr]">
        <div>
          <Eyebrow className={homeEyebrowClass}>{websites.eyebrow}</Eyebrow>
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
    </Section>
  );
}
