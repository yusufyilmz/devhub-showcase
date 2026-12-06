import "../section/sections.css";

import { cn } from "cn";

import { ItemCollections } from "../../display/collection-view/ItemCollections";
import { isSectionImage } from "../../display/media/iis-section-image";
import { SectionFrame, sectionFrameProseClassName } from "../section/section-frame";
import { SectionHeading } from "../section/section-heading";
import type { SectionProps } from "../types";
import { GalleryCollection } from "./GalleryCollection";

export function GalleryGridSection(props: SectionProps) {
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
      sectionType="gallery-grid"
      width="contained"
    >
      <div className={sectionFrameProseClassName}>
        {section.renderer === "gallery" &&
        section.items.length > 0 &&
        section.items.every((item) => isSectionImage(item.imageUrl)) ? (
          <GalleryCollection section={section} />
        ) : (
          <ItemCollections {...props} />
        )}
      </div>
    </SectionFrame>
  );
}
