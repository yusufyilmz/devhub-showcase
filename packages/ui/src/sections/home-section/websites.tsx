import { getMessages, type Locale } from "@shared/i18n";

import { StudioButton } from "../../buttons/studio-button";
import { Card } from "../../cards";
import { Section } from "../section";
import { type SiteKind, SitePreview } from "./site-preview";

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
        <ul className="grid gap-lg md:grid-cols-6">
          {websites.cards.map((card, index) => {
            const kind = card.id as SiteKind;
            const href = hrefs[kind];
            const body = (
              <>
                <SitePreview card={card} />
                <div className="home-site-caption">
                  <span>
                    {card.label} · 0{index + 1}
                  </span>
                  {href && (
                    <b>
                      {kind === "portfolio" ? websites.view : websites.template}{" "}
                      <span aria-hidden="true">↗</span>
                    </b>
                  )}
                </div>
              </>
            );
            return (
              <Card asChild key={card.id} layout="plain" surface="portfolio">
                <li className={`flex flex-col ${index < 2 ? "md:col-span-3" : "md:col-span-2"}`}>
                  {href ? (
                    <StudioButton
                      aria-label={`${card.label}: ${card.name}`}
                      className="home-site-link"
                      href={href}
                      variant="unstyled"
                    >
                      {body}
                    </StudioButton>
                  ) : (
                    body
                  )}
                </li>
              </Card>
            );
          })}
        </ul>
      </section>
    </Section>
  );
}
