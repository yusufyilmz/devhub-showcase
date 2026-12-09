import { Slot } from "radix-ui";

import { SectionFrame } from "./section-frame";
import { SectionHeading } from "./section-heading";
import type { SectionSurfaceProps } from "./types";

export function Section({
  children,
  sectionId,
  title,
  subtitle,
  className = "",
  eyebrow,
  asChild = false,
}: SectionSurfaceProps) {
  if (asChild) return <Slot.Root className={className}>{children}</Slot.Root>;
  const label = eyebrow ?? sectionId?.replaceAll("-", " ");
  return (
    <SectionFrame
      className={className}
      context="standalone"
      heading={
        title ? (
          <SectionHeading
            description={subtitle}
            eyebrow={label}
            id={sectionId ? `${sectionId}-heading` : "section-heading"}
            level={2}
            title={title}
          />
        ) : undefined
      }
      id={sectionId}
      surface="plain"
      width="contained"
    >
      {children}
    </SectionFrame>
  );
}
