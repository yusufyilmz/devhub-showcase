import "../section/sections.css";

import { cn } from "cn";

import { ItemCollections } from "../../display/collection-view/ItemCollections";
import { HeroSurface } from "../../layout";
import { SectionFrame, sectionFrameProseClassName } from "../section/section-frame";
import { SectionHeading } from "../section/section-heading";
import type { SectionProps } from "../types";

export function AboutHeroSection(props: SectionProps) {
  const { section } = props;
  if (!section.visible) return null;
  const alignment = section.options?.alignment ?? "left";
  const frame = (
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
      sectionType="about-hero"
      width="contained"
    >
      <div className={sectionFrameProseClassName}>
        <ItemCollections {...props} />
      </div>
    </SectionFrame>
  );
  if (section.options?.mediaUrl) {
    return (
      <HeroSurface
        media={{
          kind: "image",
          overlay: "strong",
          position: "center",
          url: section.options.mediaUrl,
        }}
      >
        {frame}
      </HeroSurface>
    );
  }
  return frame;
}
