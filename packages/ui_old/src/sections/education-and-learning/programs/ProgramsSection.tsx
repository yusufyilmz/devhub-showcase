import { useId } from "react";

import { Card } from "../../../cards";
import { isSectionImage } from "../../../display/media/section-image";
import { SectionHeading } from "../../../typography";
import { type ProgramIllustration, ProgramsArtwork } from "./ProgramsArtwork";

export type ProgramsSectionProps = {
  id?: string;
  title: string;
  layout?: "illustrated-grid" | "featured-program";
  programs: readonly {
    id: string;
    title: string;
    description?: string;
    image?: { src: string; alt: string };
    illustration?: ProgramIllustration;
  }[];
};

export function ProgramsSection({
  id,
  title,
  layout = "illustrated-grid",
  programs,
}: ProgramsSectionProps) {
  const headingId = useId();
  return (
    <section
      aria-labelledby={headingId}
      className="programs-section min-w-0 bg-background text-foreground wrap-anywhere"
      data-section-layout={layout}
      data-section-type="programs"
      id={id}
    >
      <div className="programs-section-content">
        <SectionHeading id={headingId} level={2} title={title} />
        <ul
          className="programs-section-list"
          // biome-ignore lint/a11y/noRedundantRoles: Keep list semantics in Safari when markers are hidden.
          role="list"
        >
          {programs.map((program, index) => {
            const image =
              program.image && isSectionImage(program.image.src) ? program.image : undefined;
            const compact = layout === "featured-program" && index > 0;
            return (
              <Card
                asChild
                className="programs-section-card min-w-0 overflow-hidden"
                interaction="static"
                key={program.id}
                layout="plain"
              >
                <li data-compact={compact && Boolean(image || program.illustration)}>
                  {image ? (
                    // biome-ignore lint/performance/noImgElement: This shared UI component displays consumer-provided media without a Next.js dependency.
                    <img
                      alt={image.alt}
                      className="programs-card-media"
                      loading="lazy"
                      src={image.src}
                    />
                  ) : program.illustration ? (
                    <ProgramsArtwork illustration={program.illustration} />
                  ) : null}
                  <div className="programs-card-details">
                    <h3 className="m-0 text-base leading-5 font-semibold">{program.title}</h3>
                    {program.description && (
                      <p className="m-0 text-sm leading-5 text-muted-foreground">
                        {program.description}
                      </p>
                    )}
                  </div>
                </li>
              </Card>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
