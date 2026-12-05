import { getMessages } from "@shared/i18n";

import { StudioButton } from "../../buttons/studio-button";
import { Background } from "../../layout";
import { HeroBlock } from "../hero-section/HeroBlock";
import { HomeHeroOrbit } from "./hero-orbit";
import { heroStyles } from "./styles";
import type { HomeHeroSectionOptions } from "./types";

export function HomeHeroSection({ action, createHref, locale = "en" }: HomeHeroSectionOptions) {
  const { homeHeroSection } = getMessages(locale).home;
  return (
    <Background
      className="home-hero-background @container rounded-none"
      effect="aurora"
      variant="transparent"
    >
      <HeroBlock
        actions={
          <>
            <StudioButton
              className={heroStyles.element6}
              href={createHref ?? action.href}
              variant="default"
            >
              {createHref ? homeHeroSection.createWebsite : action.label}{" "}
              <span aria-hidden="true">↗</span>
            </StudioButton>
            {createHref && action.signedIn && (
              <StudioButton className="home-button" href={action.href} variant="outline">
                {action.label}
              </StudioButton>
            )}
            <StudioButton className={heroStyles.element7} href="#examples" variant="link">
              {homeHeroSection.exploreExamples} <span aria-hidden="true">→</span>
            </StudioButton>
          </>
        }
        className="home-hero-backdrop"
        description={homeHeroSection.description}
        eyebrow={
          <>
            <span /> {homeHeroSection.eyebrow}
          </>
        }
        headingId="home-title"
        headingLevel="h1"
        notes={
          <>
            <span>
              <i aria-hidden="true">✓</i> {homeHeroSection.noCode}
            </span>
            <span>
              <i aria-hidden="true">✓</i> {homeHeroSection.privateUntilPublish}
            </span>
          </>
        }
        title={
          <>
            {homeHeroSection.titleLine1}
            <br />
            <span>
              {homeHeroSection.titleLine2}
              <br />
              {homeHeroSection.titleLine3}
            </span>
          </>
        }
        variant="landing"
        visual={<HomeHeroOrbit locale={locale} />}
      />
    </Background>
  );
}
