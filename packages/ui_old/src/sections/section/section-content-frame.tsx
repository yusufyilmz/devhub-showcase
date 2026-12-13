import { type ReactNode, useId } from "react";

import { SectionHeading, type SectionHeadingProps } from "../../typography";
import { SectionFrame } from "./section-frame";

export function SectionContentFrame({
  children,
  title,
  description,
  eyebrow,
  sectionType,
  layout,
  headingVariant,
  className = "@container gap-md py-xl",
}: {
  children: ReactNode;
  title: string;
  description?: string;
  eyebrow?: string;
  sectionType: string;
  layout?: string;
  className?: string;
  headingVariant?: SectionHeadingProps["variant"];
}) {
  const headingId = useId();
  return (
    <SectionFrame
      className={className}
      context="composed"
      heading={
        <SectionHeading
          description={description}
          eyebrow={eyebrow}
          id={headingId}
          level={2}
          title={title}
          variant={headingVariant}
        />
      }
      layout={layout}
      sectionType={sectionType}
    >
      {children}
    </SectionFrame>
  );
}
