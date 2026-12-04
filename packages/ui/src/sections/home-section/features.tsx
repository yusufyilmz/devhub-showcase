import { getMessages, type Locale } from "@shared/i18n";

import { Card } from "../../cards";
import { MasonryGrid } from "../../layout";
import { Section } from "../section";
import { featuresStyles } from "./styles";

type FeatureVisual = "cv" | "link" | "style";

type FeatureStep = {
  brief: string;
  details: string;
  heading: readonly string[];
  id: string;
  layout?: "main";
  points?: readonly string[];
  title: string;
  visual?: FeatureVisual;
};

/** Card order and visuals stay in code; copy comes from the catalog. */
function featureSteps(locale: Locale): readonly FeatureStep[] {
  const { steps } = getMessages(locale).home.homeFeaturesSection;
  return [
    { ...steps.portfolioLink, id: "portfolio-link", layout: "main", visual: "link" },
    { ...steps.portfolioStyle, id: "portfolio-style", visual: "style" },
    { ...steps.portfolioCv, id: "portfolio-cv", visual: "cv" },
    { ...steps.howItWorks, id: "how-it-works" },
    { ...steps.buildPortfolio, id: "build-portfolio" },
    { ...steps.sharePortfolio, id: "share-portfolio" },
    { ...steps.jobHunter, id: "job-hunter" },
    { ...steps.studioPreferences, id: "studio-preferences" },
  ];
}

function FeatureHeading({
  heading,
  locale,
  visual,
}: Pick<FeatureStep, "heading" | "visual"> & { locale: Locale }) {
  const { homeFeaturesSection } = getMessages(locale).home;
  if (visual === "link") {
    return (
      <>
        <h3>
          {heading[0]}
          <br />
          {heading[1]}
        </h3>
        <div className={featuresStyles.element7}>
          <span aria-hidden="true">↗</span>
          <div>
            <small>{homeFeaturesSection.yourPersonalLink}</small>
            <p>
              mydevstudio.vercel.app/<strong>{homeFeaturesSection.yourName}</strong>
            </p>
          </div>
        </div>
      </>
    );
  }

  if (visual === "style") {
    return (
      <>
        <div aria-hidden="true" className={featuresStyles.element11}>
          <span />
          <span />
          <span />
          <div>
            Aa<span>{homeFeaturesSection.styleWord}</span>
          </div>
        </div>
        <h3>{heading[0]}</h3>
      </>
    );
  }

  if (visual === "cv") {
    return (
      <div className={featuresStyles.element13}>
        <div aria-hidden="true" className={featuresStyles.element14}>
          <span>CV</span>↗
        </div>
        <div>
          <h3>{heading[0]}</h3>
        </div>
      </div>
    );
  }

  return <h3>{heading[0]}</h3>;
}

export function HomeFeaturesSection({ locale = "en" }: { locale?: Locale }) {
  const { homeFeaturesSection } = getMessages(locale).home;
  return (
    <Section asChild>
      <section aria-labelledby="features-title" className={featuresStyles.element1} id="features">
        <div className={featuresStyles.element2}>
          <h2 id="features-title">
            {homeFeaturesSection.title1}
            <br />
            <span>{homeFeaturesSection.title2}</span>
          </h2>
          <p>{homeFeaturesSection.description}</p>
        </div>
        <MasonryGrid columns={3}>
          {featureSteps(locale).map((step) => (
            <Card
              backdrop="accent"
              className={step.layout === "main" ? featuresStyles.element5 : featuresStyles.element9}
              id={step.id}
              key={step.id}
              reveal={{
                brief: step.brief,
                heading: (
                  <FeatureHeading heading={step.heading} locale={locale} visual={step.visual} />
                ),
                title: step.title,
              }}
            >
              <p>{step.details}</p>
              {step.points ? (
                <ul className={featuresStyles.element8}>
                  {step.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              ) : null}
            </Card>
          ))}
        </MasonryGrid>
      </section>
    </Section>
  );
}
