import { cn } from "cn";

import { ItemCollections } from "../../../../display/collection-view/ItemCollections";
import { SectionHeading } from "../../../../typography/section-heading/SectionHeading";
import { SectionFrame, sectionFrameProseClassName } from "../../../section/section-frame";
import type { SectionProps } from "../../../types";

export function WorkExperienceSection(props: SectionProps) {
  const { section } = props;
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
      sectionType="work-experience"
      width="contained"
    >
      <div className={sectionFrameProseClassName}>
        <ItemCollections {...props} />
      </div>
    </SectionFrame>
  );
}
