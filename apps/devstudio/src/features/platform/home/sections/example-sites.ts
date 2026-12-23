import type { Messages } from "@internal/config/i18n";
import type { SiteMockupData, SiteMockupKind } from "@mystudio/ui/site-mockup";

export type SiteCard = Messages["home"]["homeLanding"]["websites"]["cards"][number];
export type SiteKind = SiteMockupKind;

/** Each sample site wears a real portfolio theme and accent, so it follows light and dark. */
export const siteLooks: Record<SiteKind, Pick<SiteMockupData, "accent" | "images" | "theme">> = {
  blog: { accent: "red", images: ["blog-cover"], theme: "paper" },
  portfolio: { accent: "cyan", images: ["atlas-interface", "orbit-brand"], theme: "studio" },
  restaurant: { accent: "orange", images: ["restaurant-dish"], theme: "dune" },
  services: { accent: "pink", images: ["services-project"], theme: "gloom" },
  shop: { accent: "moss", images: ["shop-vase", "shop-lamp", "shop-mug"], theme: "bloom" },
};

export function toSiteMockup(card: SiteCard): SiteMockupData {
  const kind = card.id as SiteKind;
  const { accent, images, theme } = siteLooks[kind];
  return {
    accent,
    headline: card.headline,
    images: images.map((name) => `/examples/${name}.svg`),
    intro: card.intro,
    items: card.items,
    kind,
    name: card.name,
    nav: card.nav,
    theme,
    url: card.url,
  };
}
