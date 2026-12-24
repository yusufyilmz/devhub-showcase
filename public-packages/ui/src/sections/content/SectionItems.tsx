import type { ReactNode } from "react";

import { Card } from "../../cards/card";
import { SectionCollection } from "../../section/section-collection";
import { SectionFrame, sectionFrameProseClassName } from "../../section/section-frame";
import { SectionHeading } from "../../section/section-heading";
import type { SectionItem } from "../../section/types";
import { cn } from "../../styles/cn";
import { StepList } from "../help/StepList";
import { presenterStyles } from "../styles";
import type { SectionProps, SpecialViewOptions } from "../types";
import { SectionItemContent } from "./SectionItemContent";

type SectionItemsProps = Pick<SectionProps, "language" | "section"> & {
  quote?: boolean;
  video?: boolean;
};

/** Lays out a section's items with the renderer stored on the section. */
export function SectionItems({
  section,
  language,
  quote = false,
  video = false,
}: SectionItemsProps) {
  const items: SectionItem[] = section.items.map((item) => ({
    content: <SectionItemContent item={item} language={language} quote={quote} video={video} />,
    id: item.id,
    title: item.title,
  }));
  if (section.renderer === "steps") return <StepList items={items} />;
  if (section.renderer !== "list" && section.renderer !== "text") {
    return (
      <SectionCollection
        columns={section.options?.columns}
        items={items}
        label={section.title}
        plainMasonry
        timelineClassName="section-timeline"
        view={section.renderer}
      />
    );
  }
  return (
    <div className={presenterStyles.prose}>
      {items.map((item) => (
        <Card asChild key={item.id} layout="plain">
          <article>
            {section.renderer !== "text" && <h3>{item.title}</h3>}
            {item.content}
          </article>
        </Card>
      ))}
    </div>
  );
}

/** Shared heading and item layout for templates without a dedicated presentation. */
export function SectionItemsFrame({
  section,
  language,
  type,
  video,
  width = "contained",
  children,
}: SpecialViewOptions & {
  video?: boolean;
  width?: "contained" | "reading";
  children?: ReactNode;
}) {
  if (!section.visible || (!section.items.length && !section.options?.description)) return null;
  const alignment = section.options?.alignment ?? "left";
  return (
    <SectionFrame
      className={cn(
        "scroll-mt-24",
        alignment === "center" && "text-center",
        alignment === "right" && "text-end",
      )}
      context="composed"
      heading={
        <SectionHeading
          description={section.options?.description}
          id={`${section.id}-heading`}
          level={2}
          title={section.title}
        />
      }
      id={section.id}
      sectionType={type}
      width={width}
    >
      {children ?? (
        <div className={sectionFrameProseClassName}>
          <SectionItems language={language} section={section} video={video} />
        </div>
      )}
    </SectionFrame>
  );
}
