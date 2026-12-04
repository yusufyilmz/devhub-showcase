import "./sites.css";

import Image from "next/image";

import type { PortfolioAccentId, PortfolioTheme } from "@shared/config";
import { getMessages, type Locale, type Messages } from "@shared/i18n";

import { PreviewThemeFrame } from "./preview-theme";

export type SiteCard = Messages["home"]["homeLanding"]["websites"]["cards"][number];
export type SiteKind = "blog" | "portfolio" | "restaurant" | "services" | "shop";

/** Each sample site wears a real portfolio theme and accent, so it follows light and dark. */
export const siteLooks: Record<
  SiteKind,
  { accent: PortfolioAccentId; images: readonly string[]; theme: PortfolioTheme }
> = {
  blog: { accent: "red", images: ["blog-cover"], theme: "paper" },
  portfolio: { accent: "cyan", images: ["atlas-interface", "orbit-brand"], theme: "studio" },
  restaurant: { accent: "orange", images: ["restaurant-dish"], theme: "dune" },
  services: { accent: "pink", images: ["services-project"], theme: "gloom" },
  shop: { accent: "moss", images: ["shop-vase", "shop-lamp", "shop-mug"], theme: "bloom" },
};

function Media({ name, priority = false }: { name: string; priority?: boolean }) {
  return (
    <Image
      alt=""
      className="home-site-media"
      height={400}
      loading={priority ? "eager" : "lazy"}
      src={`/examples/${name}.svg`}
      width={600}
    />
  );
}

function SiteBody({ card, kind }: { card: SiteCard; kind: SiteKind }) {
  const { images } = siteLooks[kind];
  if (kind === "restaurant") {
    return (
      <div className="home-site-split">
        <div>
          <small>{card.intro}</small>
          <h3>{card.headline}</h3>
          <ul className="home-site-menu">
            {card.items.map(({ meta, name }) => (
              <li key={name}>
                <span>{name}</span>
                <i aria-hidden="true" />
                <b>{meta}</b>
              </li>
            ))}
          </ul>
        </div>
        <Media name={images[0] ?? ""} />
      </div>
    );
  }
  if (kind === "blog") {
    return (
      <div className="home-site-journal">
        <article>
          <Media name={images[0] ?? ""} />
          <small>{card.intro}</small>
          <h3>{card.headline}</h3>
        </article>
        <ol>
          {card.items.map(({ meta, name }) => (
            <li key={name}>
              <strong>{name}</strong>
              <small>{meta}</small>
            </li>
          ))}
        </ol>
      </div>
    );
  }
  if (kind === "shop") {
    return (
      <div className="home-site-shop">
        <h3>{card.headline}</h3>
        <small>{card.intro}</small>
        <ul>
          {card.items.map(({ meta, name }, index) => (
            <li key={name}>
              <Media name={images[index] ?? ""} />
              <span>{name}</span>
              <b>{meta}</b>
            </li>
          ))}
        </ul>
      </div>
    );
  }
  if (kind === "services") {
    return (
      <div className="home-site-split home-site-services">
        <div>
          <h3>{card.headline}</h3>
          <ul>
            {card.items.map(({ meta, name }, index) => (
              <li key={name}>
                <b>0{index + 1}</b>
                <span>{name}</span>
                <small>{meta}</small>
              </li>
            ))}
          </ul>
          <span className="home-site-action">{card.intro} ↗</span>
        </div>
        <Media name={images[0] ?? ""} />
      </div>
    );
  }
  return (
    <div className="home-site-work">
      <small>{card.intro}</small>
      <h3>{card.headline}</h3>
      <ul>
        {card.items.map(({ meta, name }, index) => (
          <li key={name}>
            <Media name={images[index] ?? ""} />
            <strong>{name}</strong>
            <small>{meta}</small>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** A miniature sample website: browser chrome, site navigation and kind-specific content. */
export function SitePreview({ card, className }: { card: SiteCard; className?: string }) {
  const kind = card.id as SiteKind;
  const { accent, theme } = siteLooks[kind];
  return (
    <PreviewThemeFrame
      accent={accent}
      aria-hidden="true"
      className={className ? `home-site ${className}` : "home-site"}
      data-site={kind}
      theme={theme}
    >
      <div className="home-preview-chrome">
        <span className="home-window-dots">
          <i />
          <i />
          <i />
        </span>
        <span>{card.url}</span>
        <span>↗</span>
      </div>
      <div className="home-site-page">
        <div className="home-site-nav">
          <strong>{card.name}</strong>
          <span>{card.nav.join("   ")}</span>
        </div>
        <SiteBody card={card} kind={kind} />
      </div>
    </PreviewThemeFrame>
  );
}

/** The hero visual: three sample sites stacked like browser windows. */
export function HomeHeroSites({ locale = "en" }: { locale?: Locale }) {
  const { cards } = getMessages(locale).home.homeLanding.websites;
  const pick = (id: SiteKind) => cards.find((card) => card.id === id);
  return (
    <div aria-hidden="true" className="home-hero-sites">
      {(["restaurant", "portfolio", "shop"] as const).map((id) => {
        const card = pick(id);
        return card ? <SitePreview card={card} key={id} /> : null;
      })}
    </div>
  );
}
