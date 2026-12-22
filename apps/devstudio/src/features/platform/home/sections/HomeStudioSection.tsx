import "./home.css";

import type { CSSProperties } from "react";

import { getMessages, type Locale, type Messages } from "@internal/config/i18n";
import { getThemePalette, type PortfolioTheme, portfolioThemes } from "@internal/types";
import { Button } from "@mystudio/ui/button";
import { Eyebrow } from "@mystudio/ui/eyebrow";
import { Masonry } from "@mystudio/ui/masonry";
import { RevealCard } from "@mystudio/ui/reveal-card";
import { Section } from "@mystudio/ui/section";

import { featureCardClass, homeEyebrowClass } from "./styles";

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
      <div aria-hidden="true" className="home-feature-visual flex items-center gap-[22px]">
        <div className="flex h-[90px] w-[70px] shrink-0 items-end justify-between rounded-[5px_15px_5px_5px] border border-[color-mix(in_srgb,var(--primary)_45%,transparent)] bg-[color-mix(in_srgb,var(--primary)_6%,transparent)] p-[12px] text-[20px] text-primary max-[761px]:h-[65px] max-[761px]:w-[48px] max-[761px]:p-[8px] max-[761px]:text-[14px]">
          <span className="font-[family-name:var(--font-geist-mono),monospace] text-[12px] leading-[normal] max-[761px]:text-[9px]">
            CV
          </span>
          ↗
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
    <div
      aria-hidden="true"
      className="my-[24px] flex items-center gap-[16px] rounded-[7px] border border-border bg-[color-mix(in_srgb,var(--background)_40%,transparent)] p-[20px]"
    >
      <span className="text-[25px] text-primary">↗</span>
      <div className="min-w-0">
        <small className="font-[family-name:var(--font-geist-mono),monospace] text-[7px] leading-[normal] tracking-[0.12em] text-muted-foreground">
          {copy.draft.toUpperCase()}
        </small>
        <p className="mt-[5px] max-w-[390px] font-[family-name:var(--font-geist-mono),monospace] text-[10px] leading-[1.7] wrap-anywhere text-muted-foreground">
          mydevstudio.vercel.app/<strong className="font-normal text-primary">yourname</strong>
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
        <Eyebrow className={homeEyebrowClass}>{studio.eyebrow}</Eyebrow>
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
            className={featureCardClass}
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
                <Eyebrow className={`${homeEyebrowClass} max-w-[390px] text-[12px] leading-[1.85]`}>
                  0{index + 1} / {card.label}
                </Eyebrow>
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
