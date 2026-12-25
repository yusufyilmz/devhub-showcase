import { ArrowUpRight } from "lucide-react";

import type { Locale } from "@internal/config/i18n";
import { Button } from "@mystudio/ui/button";
import { CTABlock } from "@mystudio/ui/cta-block";
import { FeatureBlock, FeatureVisual } from "@mystudio/ui/feature-block";
import { Section } from "@mystudio/ui/section";
import { FAQBlock } from "@mystudio/ui/sections/help";

import { homeCopy } from "@/config/home/copy";

/** How it works, common questions and the closing call to start. */
export function Closing({ locale, startHref }: { locale: Locale; startHref: string }) {
  const { steps, faq, cta } = homeCopy[locale];
  const [setup, edit, publish] = steps.cards;
  return (
    <>
      <FeatureBlock
        accent={steps.accent}
        cards={[
          {
            ...setup,
            id: "step-setup",
            visual: <FeatureVisual base="" kind="address" label={setup.label} path="yourname" />,
          },
          {
            ...edit,
            id: "step-edit",
            visual: <FeatureVisual items={steps.sections} kind="chips" />,
          },
          { ...publish, id: "step-publish", visual: <FeatureVisual kind="document" label="CV" /> },
        ]}
        eyebrow={steps.eyebrow}
        headingId="steps-title"
        id="how-it-works"
        title={steps.title}
      />
      <FAQBlock
        accent={faq.accent}
        eyebrow={faq.eyebrow}
        headingId="questions-title"
        id="questions"
        items={faq.items.map(({ question, answer }) => ({
          content: answer,
          id: question,
          title: question,
        }))}
        title={faq.title}
        variant="landing"
      />
      <Section layout="landing">
        <CTABlock
          actions={
            <Button href={startHref} size="landing">
              {cta.action} <ArrowUpRight aria-hidden="true" />
            </Button>
          }
          description={cta.description}
          eyebrow={cta.eyebrow}
          headingId="start-title"
          title={cta.title}
          variant="landing"
        />
      </Section>
    </>
  );
}
