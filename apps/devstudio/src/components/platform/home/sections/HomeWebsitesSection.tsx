import { getMessages, type Locale } from "@internal/config/i18n";
import { ShowcaseBlock } from "@mystudio/ui/showcase-block";

import { type SiteKind, toSiteMockup } from "@/lib/platform/home/sections/example-sites";

export type HomeWebsitesSectionOptions = {
  /** Sample destination per site kind. A kind without one renders without a link. */
  hrefs: Partial<Record<SiteKind, string>>;
  locale?: Locale;
};

export function HomeWebsitesSection({ hrefs, locale = "en" }: HomeWebsitesSectionOptions) {
  const { websites } = getMessages(locale).home.homeLanding;
  return (
    <ShowcaseBlock
      accent={websites.accent}
      description={websites.description}
      eyebrow={websites.eyebrow}
      headingId="examples-title"
      id="examples"
      items={websites.cards.map((card) => ({
        actionLabel: card.id === "portfolio" ? websites.view : websites.template,
        href: hrefs[card.id as SiteKind],
        id: card.id,
        label: card.label,
        site: toSiteMockup(card),
      }))}
      labels={{
        next: websites.next,
        preview: websites.preview,
        previous: websites.previous,
        showSlide: websites.showSlide,
      }}
      title={websites.title}
    />
  );
}
