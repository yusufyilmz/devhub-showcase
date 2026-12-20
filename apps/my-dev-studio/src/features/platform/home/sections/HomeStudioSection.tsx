import "./home.css";

import type { CSSProperties } from "react";

import { getMessages, type Locale, type Messages } from "@internal/config/i18n";
import { getThemePalette, type PortfolioTheme, portfolioThemes } from "@internal/types";
import { Button } from "@mydevstudio/ui/button";
import { Masonry } from "@mydevstudio/ui/masonry";
import { RevealCard } from "@mydevstudio/ui/reveal-card";
import { Section } from "@mydevstudio/ui/section";

type StudioCopy = Messages["home"]["homeLanding"]["studio"];
type StudioCardId = StudioCopy["cards"][number]["id"];

const demoThemes: readonly PortfolioTheme[] = ["studio", "paper", "graphite", "bloom"];

function swatch(id: PortfolioTheme): CSSProperties {
  const theme = portfolioThemes.find((item) => item.id === id);
  const palette = getThemePalette(id, theme?.swatch ?? "dark");
  const rgb = (value: string) => `rgb(${value.replaceAll(" ", ", ")})`;
  return {
    background: rgb(palette.surface),
    borderColor: rgb(palette.border),
    color: rgb(palette.text),
  };
}

/** One focal product cue per card. */
function CardVisual({ copy, id }: { copy: StudioCopy; id: StudioCardId }) {
  if (id === "pageforge") {
    return (
      <div aria-hidden="true" className="home-feature-visual home-mini-editor">
        <ul>
          {copy.sections.slice(0, 4).map((name, index) => (
            <li data-active={index === 1 || undefined} key={name}>
              {name}
            </li>
          ))}
        </ul>
        <div>
          <i />
          <i />
          <span />
        </div>
      </div>
    );
  }
  if (id === "portfolio") {
    return (
      <div aria-hidden="true" className="home-feature-visual home-feature-cv">
        <div className="home-file-icon">
          <span>CV</span>↗
        </div>
        <div className="home-mini-lines">
          <i />
          <i />
          <i />
        </div>
      </div>
    );
  }
  if (id === "themes") {
    return (
      <div aria-hidden="true" className="home-feature-visual home-mini-themes">
        {demoThemes.map((theme) => (
          <span key={theme} style={swatch(theme)}>
            Aa
          </span>
        ))}
      </div>
    );
  }
  if (id === "sections") {
    return (
      <div aria-hidden="true" className="home-feature-visual home-mini-chips">
        {copy.sections.map((name) => (
          <span key={name}>{name}</span>
        ))}
      </div>
    );
  }
  if (id === "fitness") {
    return (
      <ul aria-hidden="true" className="home-feature-visual home-mini-agenda">
        {copy.agenda.map((entry) => (
          <li key={entry}>{entry}</li>
        ))}
      </ul>
    );
  }
  return (
    <div aria-hidden="true" className="home-feature-visual home-url-demo">
      <span>↗</span>
      <div>
        <small>{copy.draft.toUpperCase()}</small>
        <p>
          mydevstudio.vercel.app/<strong>yourname</strong>
        </p>
      </div>
    </div>
  );
}

export function HomeStudioSection({
  hrefs,
  locale = "en",
}: {
  /** Destination per card. A card without one shows no link. */
  hrefs: Partial<Record<StudioCardId, string>>;
  locale?: Locale;
}) {
  const { studio } = getMessages(locale).home.homeLanding;
  return (
    <Section
      aria-labelledby="features-title"
      className="max-w-none gap-0 p-0 home-container home-features"
      id="features"
    >
      <div className="home-section-intro">
        <p className="home-eyebrow">{studio.eyebrow}</p>
        <h2 id="features-title">
          {studio.title}
          <br />
          <span>{studio.accent}</span>
        </h2>
        <p>{studio.description}</p>
      </div>
      <Masonry className="mt-xl" columns={3}>
        {studio.cards.map((card, index) => (
          <RevealCard
            backdrop="accent"
            brief={card.brief}
            className="home-feature-card"
            details={
              <>
                <p>{card.details}</p>
                {hrefs[card.id] && (
                  <Button href={hrefs[card.id]} size="sm" variant="link">
                    {studio.view} {card.label} <span aria-hidden="true">→</span>
                  </Button>
                )}
              </>
            }
            heading={card.title}
            id={`studio-${card.id}`}
            intro={
              <>
                <p className="home-eyebrow">
                  0{index + 1} / {card.label}
                </p>
                <CardVisual copy={studio} id={card.id} />
              </>
            }
            key={card.id}
            subject={card.title}
          />
        ))}
      </Masonry>
    </Section>
  );
}
