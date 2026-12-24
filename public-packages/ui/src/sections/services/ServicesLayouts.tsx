import "./services-layouts.css";

import { Card } from "../../cards/card";
import { Section } from "../../section/section";
import { SectionHeading } from "../../section/section-heading";
import { SectionItemContent } from "../content/SectionItemContent";
import type { SectionProps } from "../types";

export function ServicesPackages({ section, language }: SectionProps) {
  const headingId = `${section.id}-heading`;
  return (
    <Section
      aria-labelledby={headingId}
      className="services-branded services-packages scroll-mt-24 min-w-0 wrap-anywhere"
      data-section-layout="services-packages"
      data-section-type="services"
      id={section.id}
      layout="custom"
    >
      <div className="services-branded-content">
        <h2 className="services-packages-heading" id={headingId}>
          {section.title}
        </h2>
        {section.options?.description && (
          <p className="mt-sm text-muted-foreground">{section.options.description}</p>
        )}
        {section.items.length > 0 && (
          // biome-ignore lint/a11y/noRedundantRoles: Safari drops list semantics when list-style is none.
          <ul className="services-package-list" role="list">
            {section.items.map((item) => (
              <Card
                asChild
                className="services-package-card"
                interaction="static"
                key={item.id}
                layout="plain"
              >
                <li>
                  <h3>{item.title}</h3>
                  {item.body && <p className="services-package-caption">{item.body}</p>}
                  {item.value && <p className="services-package-price">{item.value}</p>}
                  <div className="services-package-details">
                    <SectionItemContent
                      hideMetadata
                      item={{ ...item, body: "" }}
                      language={language}
                    />
                  </div>
                </li>
              </Card>
            ))}
          </ul>
        )}
      </div>
    </Section>
  );
}

export function ServicesIndex({ section, language }: SectionProps) {
  const headingId = `${section.id}-heading`;
  return (
    <Section
      aria-labelledby={headingId}
      className="services-branded services-index scroll-mt-24 min-w-0 wrap-anywhere"
      data-section-layout="services-index"
      data-section-type="services"
      id={section.id}
      layout="custom"
    >
      <div className="services-branded-content">
        <SectionHeading
          className="services-index-heading"
          description={section.options?.description}
          id={headingId}
          level={2}
          title={section.title}
          variant="display-sm"
        />
        {section.items.length > 0 && (
          // biome-ignore lint/a11y/noRedundantRoles: Safari drops list semantics when list-style is none.
          <ul className="services-index-list" role="list">
            {section.items.map((item) => (
              <li className="services-index-item" key={item.id}>
                {item.period && <p className="services-index-label">{item.period}</p>}
                <div className="services-index-item-content">
                  <h3>{item.title}</h3>
                  <SectionItemContent hideMetadata item={item} language={language} />
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </Section>
  );
}
