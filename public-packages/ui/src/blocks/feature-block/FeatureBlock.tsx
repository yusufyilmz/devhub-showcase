import "./feature-block.css";

import { Button } from "../../actions/button";
import { RevealCard } from "../../cards/reveal-card";
import { Masonry } from "../../collections/masonry";
import { Section } from "../../sections/core/section";
import { SectionHeading } from "../../sections/core/section-heading";
import { landingEyebrowClass } from "../../sections/core/section-heading/styles";
import { cn } from "../../styles/cn";
import { Eyebrow } from "../../typography/eyebrow";
import { featureCardClass } from "./styles";
import type { FeatureBlockProps } from "./types";

/** Introduce a set of features as numbered cards whose details open on demand. */
export function FeatureBlock({
  title,
  headingId,
  eyebrow,
  accent,
  description,
  cards,
  className,
  ...props
}: FeatureBlockProps) {
  return (
    <Section
      aria-labelledby={headingId}
      className={cn("pt-[105px] max-[761px]:pt-[65px]", className)}
      layout="landing"
      {...props}
    >
      <SectionHeading
        accent={accent}
        description={description}
        eyebrow={eyebrow}
        id={headingId}
        level={2}
        title={title}
        variant="landing"
      />
      <Masonry className="mt-xl" columns={3}>
        {cards.map((card, index) => (
          <RevealCard
            backdrop="accent"
            brief={card.brief}
            className={featureCardClass}
            details={
              <>
                <p>{card.details}</p>
                {card.link && (
                  <Button href={card.link.href} size="sm" variant="link">
                    {card.link.label} <span aria-hidden="true">→</span>
                  </Button>
                )}
              </>
            }
            heading={card.title}
            id={card.id}
            intro={
              <>
                <Eyebrow
                  className={cn(landingEyebrowClass, "max-w-[390px] text-[12px] leading-[1.85]")}
                >
                  0{index + 1} / {card.label}
                </Eyebrow>
                {card.visual}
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
