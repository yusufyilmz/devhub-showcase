import { cn } from "cn";

import { SectionHeading } from "../../../typography/section-heading/SectionHeading";
import { SectionFrame } from "../../section/section-frame";
import type { SectionProps } from "../../types";

export function HeadingSection(props: SectionProps) {
  const { section } = props;
  if (!section.visible) return null;
  const alignment = section.options?.alignment ?? "left";
  return (
    <SectionFrame
      className={cn(
        "@container scroll-mt-24 py-xl @min-[64rem]:py-2xl",
        alignment === "center" && "text-center",
        alignment === "right" && "text-end",
      )}
      context="composed"
      heading={
        <SectionHeading
          className={cn(
            "before:mb-xs before:h-0.5 before:w-14 before:rounded-full before:bg-primary @min-[40rem]:[&_[data-heading-variant]]:text-6xl",
            alignment === "center" && "before:justify-self-center [&_p]:mx-auto",
            alignment === "right" && "before:justify-self-end [&_p]:ms-auto",
          )}
          description={section.options?.description}
          id={`${section.id}-heading`}
          level={2}
          title={section.title}
          variant="display"
        />
      }
      id={section.id}
      sectionType="heading"
      width="contained"
    />
  );
}
