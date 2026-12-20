import { SectionHeading } from "@mydevstudio/ui/section-heading";

import { SectionFrame } from "./section-frame";
import { sectionClassName, sectionStyles } from "./styles";
import type { SectionSurfaceProps } from "./types";

export function Section({
  children,
  sectionId,
  title,
  subtitle,
  className = "",
  eyebrow,
}: SectionSurfaceProps) {
  const label = eyebrow ?? sectionId?.replaceAll("-", " ");
  return (
    <SectionFrame
      className={sectionClassName(className)}
      context="standalone"
      heading={
        <SectionHeading
          className={sectionStyles.element1}
          description={subtitle}
          eyebrow={label}
          id={sectionId ? `${sectionId}-heading` : "section-heading"}
          level={2}
          title={title ?? ""}
        />
      }
      id={sectionId}
      surface="plain"
      width="contained"
    >
      {children}
    </SectionFrame>
  );
}
