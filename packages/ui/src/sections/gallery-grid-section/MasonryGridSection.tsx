import "../section/sections.css";

import { cn } from "cn";

import { SectionCollectionView } from "../collection-view/SectionCollectionView";
import { SectionFrame, sectionFrameProseClassName } from "../section/section-frame";
import { SectionHeading } from "../section/section-heading";
import type { SectionProps } from "../types";

export function MasonryGridSection(props: SectionProps) {
  const section = { ...props.section, renderer: "masonry" as const };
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
      sectionType="gallery-grid"
      width="contained"
    >
      <div className={sectionFrameProseClassName}>
        <SectionCollectionView {...props} section={section} type="gallery-grid" />
      </div>
    </SectionFrame>
  );
}
