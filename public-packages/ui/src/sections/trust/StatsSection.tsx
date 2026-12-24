import "./stats-layout.css";

import { Card } from "../../cards/card";
import { Separator } from "../../layout/separator";
import { Section } from "../../section/section";
import { SectionHeading } from "../../section/section-heading";
import { safeLink as isWebLink } from "../../utils/safe-link";
import { CollectionFrame } from "../CollectionFrame";
import { SectionItemContent } from "../content/SectionItemContent";
import { SectionItems } from "../content/SectionItems";
import type { SectionProps } from "../types";

export function StatsSection(props: SectionProps) {
  const { section } = props;
  const { description, layout } = section.options ?? {};
  if (!section.visible || (!section.items.length && !description)) return null;
  if (layout === "stats-metric-index" || layout === "stats-summary-band") {
    return <StatsLayout {...props} layout={layout} />;
  }
  return (
    <CollectionFrame section={section} type="stats" view="statistics">
      <SectionItems {...props} />
    </CollectionFrame>
  );
}

function StatsLayout({
  language,
  layout,
  section,
}: SectionProps & { layout: "stats-metric-index" | "stats-summary-band" }) {
  const headingId = `${section.id}-heading`;
  const summary = layout === "stats-summary-band";
  return (
    <Section
      aria-labelledby={headingId}
      className="stats-layout min-w-0 scroll-mt-24 wrap-anywhere"
      data-section-layout={layout}
      data-section-type="stats"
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
        // biome-ignore lint/a11y/noRedundantRoles: Keep list semantics in Safari when markers are hidden.
        <ul className="stats-layout-items" role="list">
          {section.items.map((item) => {
            const metric = (
              <div className="stats-layout-metric" key={item.id}>
                {item.value && <p className="stats-layout-value">{item.value}</p>}
                <div className="stats-layout-label">
                  <h3>{isWebLink(item.url) ? <a href={item.url}>{item.title}</a> : item.title}</h3>
                  <SectionItemContent hideLink hideMetadata item={item} language={language} />
                  {item.period && <p>{item.period}</p>}
                </div>
              </div>
            );
            return summary ? (
              <Card
                asChild
                className="stats-layout-card"
                interaction="static"
                key={item.id}
                layout="plain"
              >
                <li>{metric}</li>
              </Card>
            ) : (
              <li key={item.id}>
                <Separator />
                {metric}
              </li>
            );
          })}
        </ul>
      )}
    </Section>
  );
}
