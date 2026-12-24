import "./contact-info-section.css";

import { Mail, MapPin } from "lucide-react";

import { Card } from "../../cards/card";
import { Section } from "../../section/section";
import { SectionHeading } from "../../section/section-heading";
import { CollectionFrame } from "../CollectionFrame";
import { SectionItemContent } from "../content/SectionItemContent";
import { SectionItems } from "../content/SectionItems";
import type { SectionProps } from "../types";
import { ContactLocationHours, ContactVisitLayout } from "./ContactVisitLayout";

export function ContactInfoSection(props: SectionProps) {
  const { section, language } = props;
  if (!section.visible || (!section.items.length && !section.options?.description)) return null;
  const layout = section.options?.layout;
  if (layout === "contact-location-hours") return <ContactLocationHours {...props} />;
  if (layout === "contact-visit-booking" || layout === "contact-visit-details") {
    return <ContactVisitLayout {...props} layout={layout} />;
  }

  if (section.renderer === "cards") {
    const headingId = `${section.id}-heading`;
    return (
      <Section
        aria-labelledby={headingId}
        className="contact-details-section scroll-mt-24 min-w-0 wrap-anywhere"
        data-alignment={section.options?.alignment ?? "left"}
        data-columns={section.options?.columns ?? 3}
        data-section-type="contact-info"
        id={section.id}
        layout="custom"
      >
        <SectionHeading
          description={section.options?.description}
          id={headingId}
          level={2}
          title={section.title}
        />
        {section.items.length > 0 && (
          <div className="contact-details-cards">
            {section.items.map((item) => {
              const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(item.body.trim());
              const isLocation = /^(location|konum|ubicaci[oó]n)$/iu.test(item.title.trim());
              const Icon = isEmail ? Mail : isLocation ? MapPin : null;
              return (
                <Card
                  asChild
                  className="contact-details-card"
                  interaction="static"
                  key={item.id}
                  layout="plain"
                >
                  <article>
                    <div className="grid min-w-0 gap-xs">
                      <h3 className="font-mono text-xs font-medium tracking-widest text-muted-foreground uppercase">
                        {item.title}
                      </h3>
                      <div className="grid min-w-0 gap-xs text-base font-medium text-card-foreground [&_a]:underline">
                        <SectionItemContent item={item} language={language} />
                      </div>
                    </div>
                    {Icon && (
                      <Icon aria-hidden="true" className="size-5 shrink-0 text-muted-foreground" />
                    )}
                  </article>
                </Card>
              );
            })}
          </div>
        )}
      </Section>
    );
  }

  return (
    <CollectionFrame section={section} type="contact-info" view="links">
      <SectionItems {...props} />
    </CollectionFrame>
  );
}
