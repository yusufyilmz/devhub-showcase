import "./timeline-section.css";

import { cn } from "cn";

import { Card } from "../../../cards";
import { ItemCollections } from "../../../display/collection-view/ItemCollections";
import { ItemContent } from "../../../display/collection-view/ItemContent";
import { Timeline, TimelineConnector, TimelineIcon, TimelineItem } from "../../../display/timeline";
import { SectionHeading } from "../../../typography/section-heading/SectionHeading";
import { SectionFrame, sectionFrameProseClassName } from "../../section/section-frame";
import type { SectionProps } from "../../types";

type TimelineSectionProps = SectionProps & {
  eyebrow?: string;
  heading?: "original" | "shared";
  highlightedItemId?: string;
};

export function TimelineSection(props: TimelineSectionProps) {
  const { section } = props;
  if (!section.visible || (!section.items.length && !section.options?.description)) return null;
  const alignment = section.options?.alignment ?? "left";
  const headingId = `${section.id}-heading`;
  const heading =
    props.heading === "original" ? (
      <header className="grid min-w-0 gap-s wrap-anywhere" id={headingId}>
        {props.eyebrow && (
          <p className="m-0 font-mono text-xs font-medium tracking-wide text-primary uppercase">
            {props.eyebrow}
          </p>
        )}
        <h2 className="m-0 text-section font-semibold tracking-tight">{section.title}</h2>
        {section.options?.description && (
          <p className="m-0 text-base leading-relaxed text-muted-foreground">
            {section.options.description}
          </p>
        )}
      </header>
    ) : (
      <SectionHeading
        description={section.options?.description}
        eyebrow={props.eyebrow}
        id={headingId}
        level={2}
        title={section.title}
      />
    );
  return (
    <SectionFrame
      className={cn(
        "@container scroll-mt-24",
        alignment === "center" && "text-center",
        alignment === "right" && "text-end",
      )}
      context="composed"
      heading={heading}
      id={section.id}
      sectionType="timeline"
      width="contained"
    >
      {section.renderer === "timeline" && section.items.length > 0 ? (
        <Timeline className="portfolio-milestones">
          {section.items.map(({ period, ...item }) => {
            const highlighted = item.id === props.highlightedItemId;
            return (
              <TimelineItem className="portfolio-milestone" key={item.id}>
                <TimelineIcon
                  className={cn("portfolio-milestone-marker", highlighted && "border-primary")}
                  color={highlighted ? "bg-primary/25" : "bg-muted-foreground"}
                />
                <TimelineConnector className="portfolio-milestone-line" color="bg-border" />
                <Card
                  asChild
                  className={cn("portfolio-milestone-card", highlighted && "border-primary/70")}
                  interaction="static"
                  layout="plain"
                  surface="portfolio"
                >
                  <article>
                    {period && <p className="portfolio-milestone-date">{period}</p>}
                    <h3 className="m-0 text-lg font-semibold wrap-anywhere">{item.title}</h3>
                    <ItemContent item={item} language={props.language} />
                  </article>
                </Card>
              </TimelineItem>
            );
          })}
        </Timeline>
      ) : (
        <div className={sectionFrameProseClassName}>
          <ItemCollections {...props} />
        </div>
      )}
    </SectionFrame>
  );
}
