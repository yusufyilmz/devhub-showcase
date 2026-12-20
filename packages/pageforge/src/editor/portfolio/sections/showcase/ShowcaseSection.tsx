import { cn } from "cn";

import { SectionHeading } from "@mydevstudio/ui/section-heading";

import { ItemCollections } from "../content/ItemCollections";
import { SectionFrame, sectionFrameProseClassName } from "../frame/section-frame";
import type { SectionProps } from "../types";
import { ShowcaseTemplateGallery, type TemplateGalleryActions } from "./ShowcaseTemplateGallery";

export function ShowcaseSection(
  props: SectionProps & {
    eyebrow?: string;
    layout?: "template-gallery";
    templateActions?: TemplateGalleryActions;
  },
) {
  const { eyebrow, layout, section, templateActions } = props;
  if (!section.visible || (!section.items.length && !section.options?.description)) return null;
  const alignment = section.options?.alignment ?? "left";
  return (
    <SectionFrame
      className={cn(
        "scroll-mt-24",
        layout && "@container",
        alignment === "center" && "text-center",
        alignment === "right" && "text-end",
      )}
      context="composed"
      heading={
        <SectionHeading
          description={section.options?.description}
          eyebrow={eyebrow}
          id={`${section.id}-heading`}
          layout={layout ? "responsive" : undefined}
          level={2}
          title={section.title}
          variant={layout ? "display" : undefined}
        />
      }
      id={section.id}
      sectionType="showcase"
      width="contained"
    >
      <div className={sectionFrameProseClassName}>
        {layout === "template-gallery" ? (
          <ShowcaseTemplateGallery actions={templateActions} section={section} />
        ) : (
          <ItemCollections {...props} />
        )}
      </div>
    </SectionFrame>
  );
}
