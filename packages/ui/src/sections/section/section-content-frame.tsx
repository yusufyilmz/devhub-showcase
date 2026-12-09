import { type ReactNode, useId } from "react";

import { SectionHeading } from "../../typography";
import { SectionFrame } from "./section-frame";

export function SectionContentFrame({
  children,
  title,
  description,
  eyebrow,
  sectionType,
  layout,
}: {
  children: ReactNode;
  title: string;
  description?: string;
  eyebrow?: string;
  sectionType: string;
  layout?: string;
}) {
  const headingId = useId();
  return (
    <SectionFrame
      className="@container gap-md py-xl"
      context="composed"
      heading={
        <SectionHeading
          description={description}
          eyebrow={eyebrow}
          id={headingId}
          level={2}
          title={title}
        />
      }
      layout={layout}
      sectionType={sectionType}
    >
      {children}
    </SectionFrame>
  );
}
