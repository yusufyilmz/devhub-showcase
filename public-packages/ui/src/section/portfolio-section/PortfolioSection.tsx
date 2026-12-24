import { cn } from "../../styles/cn";
import { SectionFrame } from "../section-frame";
import { SectionHeading } from "../section-heading";
import type { SectionSurfaceProps } from "../types";

export function PortfolioSection({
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
      className={cn("portfolio-section", className)}
      context="standalone"
      heading={
        <SectionHeading
          className="section-heading"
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
