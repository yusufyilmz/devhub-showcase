import "./contact-form-section.css";

import { Card } from "../../cards/card";
import { getPortfolioCopy } from "../../portfolio/languages";
import { Section } from "../../section/section";
import { SectionHeading } from "../../section/section-heading";
import type { SectionProps } from "../types";
import { SectionContactView } from "./SectionContactView";

export function ContactFormSection(props: SectionProps) {
  const { section, language } = props;
  if (!section.visible) return null;

  const headingId = `${section.id}-heading`;
  const { alignment, columns, description, email, layout } = section.options ?? {};
  const split = layout === "contact-split";
  const heading = (
    <SectionHeading description={description} id={headingId} level={2} title={section.title} />
  );

  return (
    <Section
      aria-labelledby={headingId}
      className="contact-inquiry-section @container scroll-mt-24 min-w-0 wrap-anywhere"
      data-alignment={alignment ?? "left"}
      data-columns={columns ?? 3}
      data-section-layout={split ? "contact-split" : undefined}
      data-section-type="contact-form"
      id={section.id}
      layout="custom"
    >
      <div className="contact-inquiry-layout" data-has-form={email ? "true" : undefined}>
        {split ? (
          <Card asChild className="contact-inquiry-intro" interaction="static" layout="plain">
            <header>
              {heading}
              {email && (
                <dl className="grid gap-xs text-sm">
                  <dt className="font-mono text-xs tracking-widest text-muted-foreground uppercase">
                    {getPortfolioCopy(language).email}
                  </dt>
                  <dd className="font-medium text-foreground">{email}</dd>
                </dl>
              )}
            </header>
          </Card>
        ) : (
          heading
        )}
        <SectionContactView {...props} type="contact-form" />
      </div>
    </Section>
  );
}
