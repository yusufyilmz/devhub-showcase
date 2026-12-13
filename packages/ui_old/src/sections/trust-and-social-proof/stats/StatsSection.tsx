import "./stats-layout.css";

import { safeLink } from "@shared/utils";

import { Card } from "../../../cards";
import { ItemCollections } from "../../../display/collection-view/ItemCollections";
import { ItemContent } from "../../../display/collection-view/ItemContent";
import { Separator } from "../../../layout/separator";
import { SectionHeading } from "../../../typography";
import { presenterStyles, sectionPresentationClassName } from "../../styles";
import type { SectionProps } from "../../types";

export function StatsSection(props: SectionProps) {
  const { section } = props;
  const { description, layout } = section.options ?? {};
  if (!section.visible || (!section.items.length && !description)) return null;
  if (layout === "stats-metric-index" || layout === "stats-summary-band") {
    return <StatsLayout {...props} layout={layout} />;
  }
  return (
    <section
      aria-labelledby={`${section.id}-heading`}
      className={sectionPresentationClassName(
        section.composition ?? "stats",
        "stats",
        "statistics",
      )}
      data-alignment={section.options?.alignment ?? "left"}
      data-columns={section.options?.columns ?? 3}
      data-section-type="stats"
      id={section.id}
    >
      <h2 id={`${section.id}-heading`}>{section.title}</h2>
      {section.options?.description && (
        <p className={presenterStyles.element8}>{section.options.description}</p>
      )}
      <ItemCollections {...props} />
    </section>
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
    <section
      aria-labelledby={headingId}
      className="stats-layout min-w-0 scroll-mt-24 wrap-anywhere"
      data-section-layout={layout}
      data-section-type="stats"
      id={section.id}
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
                  <h3>{safeLink(item.url) ? <a href={item.url}>{item.title}</a> : item.title}</h3>
                  <ItemContent hideLink hideMetadata item={item} language={language} />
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
    </section>
  );
}
