import { getMessages } from "@shared/i18n";

import { StudioButton } from "../../buttons/studio-button";
import { Background } from "../../layout";
import { HeroBlock } from "../hero-section/HeroBlock";
import { PortfolioPreview } from "./portfolio-preview";
import { heroStyles } from "./styles";
import type { HomeHeroSectionOptions } from "./types";

export function HomeHeroSection({ action, exampleHref, locale = "en" }: HomeHeroSectionOptions) {
  const { homeHeroSection } = getMessages(locale).home;
  return (
    <Background className="home-hero-background rounded-none" effect="aurora" variant="transparent">
      <HeroBlock
        actions={
          <>
            <StudioButton className={heroStyles.element6} href={action.href} variant="default">
              {action.label} <span aria-hidden="true">↗</span>
            </StudioButton>
            <StudioButton
              className={heroStyles.element7}
              href={exampleHref ?? "https://mydevstudio.vercel.app/yusufyilmz"}
              variant="link"
            >
              {homeHeroSection.seePortfolio} <span aria-hidden="true">→</span>
            </StudioButton>
          </>
        }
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
            {homeHeroSection.titleLine2}
            <br />
            <span>{homeHeroSection.titleLine3}</span>
          </>
        }
        variant="landing"
        visual={<PortfolioPreview />}
      />
    </Background>
  );
}
