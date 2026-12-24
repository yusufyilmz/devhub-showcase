import "./newsletter-section.css";

import { Card } from "../../cards/card";
import { Section } from "../../section/section";
import { SectionHeading } from "../../section/section-heading";
import type { SectionProps } from "../types";
import { SectionNewsletterView } from "./SectionNewsletterView";

export function NewsletterSection(props: SectionProps) {
  const { section } = props;
  if (!section.visible) return null;
  const headingId = `${section.id}-heading`;
  return (
    <Section
      aria-labelledby={headingId}
      className="newsletter-signup-section scroll-mt-24 min-w-0 wrap-anywhere"
      data-alignment={section.options?.alignment ?? "left"}
      data-section-type="newsletter"
      id={section.id}
      layout="custom"
    >
      <Card className="newsletter-signup-card" interaction="static" layout="plain">
        <SectionHeading
          className="newsletter-signup-heading"
          description={section.options?.description}
          id={headingId}
          level={2}
          title={section.title}
        />
        <SectionNewsletterView {...props} type="newsletter" />
      </Card>
    </Section>
  );
}
