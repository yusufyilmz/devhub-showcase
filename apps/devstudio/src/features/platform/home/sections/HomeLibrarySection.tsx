import "./home.css";

import type { ReactNode } from "react";

import { format, getMessages, type Locale } from "@internal/config/i18n";
import type { PageAction } from "@internal/types";
import { Button } from "@mystudio/ui/button";
import { Card } from "@mystudio/ui/card";
import { Eyebrow } from "@mystudio/ui/eyebrow";
import { Section } from "@mystudio/ui/section";

import { homeEyebrowClass, homePrimaryButtonClass } from "./styles";

type HomeLibrarySectionProps = {
  action: PageAction;
  children: ReactNode;
  count: number;
  locale?: Locale;
};

export function HomeLibrarySection({
  action,
  children,
  count,
  locale = "en",
}: HomeLibrarySectionProps) {
  const {
    homeLibrarySection,
    homePricingSection: { buttons },
  } = getMessages(locale).home;
  const { cvImport, templates } = homeLibrarySection.cards;
  return (
    <Section
      aria-labelledby="library-title"
      className="home-container home-library max-w-none gap-0 p-0"
      id="section-library"
    >
      <div className="home-library-header">
        <div className="home-section-intro">
          <Eyebrow className={homeEyebrowClass}>{homeLibrarySection.eyebrow}</Eyebrow>
          <h2 id="library-title">
            {homeLibrarySection.title1}
            <br />
            <span>{homeLibrarySection.title2}</span>
          </h2>
          <p>{format(homeLibrarySection.description, { count })}</p>
        </div>
        <div className="home-library-count">
          <strong>
            {count}
            <span>{homeLibrarySection.sectionTypes}</span>
          </strong>
          <p>{homeLibrarySection.sectionTypesNote}</p>
          <span>{homeLibrarySection.sectionTypesSteps}</span>
        </div>
      </div>

      {children}
      <div className="home-library-workflows">
        <Card className="home-plan" layout="custom">
          <span className="home-feature-index">{cvImport.eyebrow}</span>
          <h3>{cvImport.title}</h3>
          <p>{cvImport.description}</p>
          <Button className={`${homePrimaryButtonClass} mt-[20px]`} href={action.href}>
            {buttons.startCv} <span aria-hidden="true">↗</span>
          </Button>
          <p className="home-sample-note">{cvImport.note}</p>
        </Card>
        <Card className="home-plan" layout="custom">
          <span className="home-feature-index">{templates.eyebrow}</span>
          <h3>{templates.title}</h3>
          <p>{templates.description}</p>
          <Button className="home-text-link" href={action.href} variant="link">
            {buttons.explore}
          </Button>
        </Card>
      </div>
    </Section>
  );
}
