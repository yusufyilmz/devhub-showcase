import { useId } from "react";

import { cn } from "cn";

import { Card } from "../../cards";
import { isSectionImage } from "../../display/media/section-image";
import { SectionHeading } from "../../typography";

export type ProgramsSectionProps = {
  id?: string;
  title: string;
  layout?: "illustrated-grid" | "featured-program";
  programs: readonly {
    id: string;
    title: string;
    description?: string;
    image?: { src: string; alt: string };
  }[];
};

export function ProgramsSection({
  id,
  title,
  layout = "illustrated-grid",
  programs,
}: ProgramsSectionProps) {
  const headingId = useId();
  const featured = layout === "featured-program";
  return (
    <section
      aria-labelledby={headingId}
      className="@container min-w-0 bg-background text-foreground wrap-anywhere"
      data-section-layout={layout}
      data-section-type="programs"
      id={id}
    >
      <div className="grid min-w-0 gap-md py-xl @min-[60rem]:py-16">
        <SectionHeading id={headingId} level={2} title={title} variant="display-sm" />
        <ul
          className={cn(
            "grid min-w-0 list-none gap-sm p-0",
            featured ? "@min-[60rem]:grid-cols-2" : "@min-[60rem]:grid-cols-3",
          )}
          // biome-ignore lint/a11y/noRedundantRoles: Keep list semantics in Safari when markers are hidden.
          role="list"
        >
          {programs.map((program, index) => {
            const compact = featured && index > 0;
            const image =
              program.image && isSectionImage(program.image.src) ? program.image : undefined;
            return (
              <Card
                asChild
                className={cn(
                  "min-w-0 overflow-hidden rounded-xl",
                  compact &&
                    image &&
                    "grid grid-cols-[minmax(0,0.7fr)_minmax(0,1.3fr)] items-stretch @min-[60rem]:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)]",
                  featured && index === 0 && programs.length > 2 && "@min-[60rem]:row-span-2",
                )}
                interaction="static"
                key={program.id}
                layout="plain"
              >
                <li>
                  {image && (
                    // biome-ignore lint/performance/noImgElement: This shared UI component displays consumer-provided media without a Next.js dependency.
                    <img
                      alt={image.alt}
                      className="block size-full aspect-[3/2] object-cover"
                      loading="lazy"
                      src={image.src}
                    />
                  )}
                  <div className="grid min-w-0 content-center gap-xs p-sm">
                    <h3 className="font-semibold">{program.title}</h3>
                    {program.description && (
                      <p className="text-sm leading-relaxed text-muted-foreground">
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
