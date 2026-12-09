import { cn } from "cn";

import { ItemCollections } from "../../../display/collection-view/ItemCollections";
import { isSectionImage } from "../../../display/media/iis-section-image";
import { SectionHeading } from "../../../typography/section-heading/SectionHeading";
import { SectionFrame, sectionFrameProseClassName } from "../../section/section-frame";
import type { SectionProps } from "../../types";
import { GalleryCollection } from "./GalleryCollection";
import { GalleryEditorial, type GalleryEditorialLayout } from "./GalleryEditorial";

export function GalleryGridSection(
  props: SectionProps & { editorialLayout?: GalleryEditorialLayout; eyebrow?: string },
) {
  const { editorialLayout, eyebrow, section } = props;
  if (!section.visible || (!section.items.length && !section.options?.description)) return null;
  const alignment = section.options?.alignment ?? "left";
  return (
    <SectionFrame
      className={cn(
        "scroll-mt-24",
        editorialLayout && "@container gap-sm @min-[64rem]:gap-lg",
        alignment === "center" && "text-center",
        alignment === "right" && "text-end",
      )}
      context="composed"
      heading={
        <SectionHeading
          description={section.options?.description}
          eyebrow={eyebrow}
          id={`${section.id}-heading`}
          layout={editorialLayout ? "responsive" : undefined}
          level={2}
          title={section.title}
          variant={editorialLayout ? "display-sm" : undefined}
        />
      }
      id={section.id}
      sectionType="gallery-grid"
      width="contained"
    >
      <div className={sectionFrameProseClassName}>
        {editorialLayout ? (
          <GalleryEditorial items={section.items} layout={editorialLayout} />
        ) : section.renderer === "gallery" &&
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
