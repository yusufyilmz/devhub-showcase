import { getMessages, type Locale } from "@shared/i18n";

import { StudioButton } from "../../buttons/studio-button";
import { Card } from "../../cards";
import { List, ListItem } from "../../display";
import { Section } from "../section";
import { type CardButton, cardButton } from "./card-buttons";
import { libraryStyles, pricingStyles } from "./styles";
import type { HomePricingSectionOptions } from "./types";

type PricingCard = {
  articleClass?: string;
  button: CardButton;
  buttonClass: string;
  description?: string;
  eyebrow: string;
  eyebrowAs?: "span";
  eyebrowClass: string;
  id: string;
  note?: string;
  planDetails?: boolean;
  points?: readonly string[];
  title: string;
  variant?: "link" | "outline";
};

/** Card layout stays in code; copy comes from the catalog. */
function pricingCards(locale: Locale): readonly PricingCard[] {
  const { homePricingSection } = getMessages(locale).home;
  return [
    {
      articleClass: pricingStyles.element5,
      button: "studio",
      buttonClass: pricingStyles.element7,
      description: homePricingSection.free.description,
      eyebrow: homePricingSection.free.eyebrow,
      eyebrowClass: pricingStyles.element9,
      id: "free",
      points: homePricingSection.free.points,
      title: homePricingSection.free.title,
      variant: "outline",
    },
    {
      articleClass: pricingStyles.element8,
      button: "pro",
      buttonClass: pricingStyles.element10,
      eyebrow: homePricingSection.pro.eyebrow,
      eyebrowClass: pricingStyles.element9,
      id: "pro",
      planDetails: true,
      points: homePricingSection.pro.points,
      title: homePricingSection.pro.title,
    },
  ];
}

function PricingPoints({ points }: { points: readonly string[] }) {
  return (
    <List listStyle="disc" noBorder>
      {points.map((point) => (
        <ListItem key={point}>{point}</ListItem>
      ))}
    </List>
  );
}

export function HomePricingSection({ action, children, locale = "en" }: HomePricingSectionOptions) {
  const { homePricingSection } = getMessages(locale).home;
  return (
    <Section asChild>
      <section aria-labelledby="pricing-title" className={pricingStyles.element1} id="pricing">
        <div className={pricingStyles.element2}>
          <p className={pricingStyles.element3}>{homePricingSection.eyebrow}</p>
          <h2 id="pricing-title">
            {homePricingSection.title1}
            <br />
            <span>{homePricingSection.title2}</span>
          </h2>
          <p>{homePricingSection.description}</p>
        </div>
        <div className={pricingStyles.element4}>
          {pricingCards(locale).map((card) => {
            const button = cardButton(card.button, action, homePricingSection.buttons);
            return (
              <Card asChild key={card.id} layout="plain" surface="portfolio">
                <article className={card.articleClass}>
                  {card.eyebrowAs === "span" ? (
                    <span className={card.eyebrowClass}>{card.eyebrow}</span>
                  ) : (
                    <p className={card.eyebrowClass}>{card.eyebrow}</p>
                  )}
                  <h3>{card.title}</h3>
                  {card.planDetails ? children : null}
                  {card.description ? <p>{card.description}</p> : null}
                  {card.points ? <PricingPoints points={card.points} /> : null}
                  <StudioButton
                    className={card.buttonClass}
                    href={button.href}
                    variant={card.variant}
                  >
                    {button.label}
                  </StudioButton>
                  {card.note ? <p className={libraryStyles.element9}>{card.note}</p> : null}
                </article>
              </Card>
            );
          })}
        </div>
        <p className={pricingStyles.element11}>{homePricingSection.disclaimer}</p>
      </section>
    </Section>
  );
}
