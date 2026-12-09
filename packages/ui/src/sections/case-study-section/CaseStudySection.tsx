import { useId } from "react";

import { cn } from "cn";

import { isSectionImage } from "../../display/media/section-image";
import { Separator } from "../../layout/separator";
import { Eyebrow } from "../../typography/Eyebrow";
import { SectionHeading } from "../../typography/section-heading/SectionHeading";
import { SectionFrame } from "../section/section-frame";

export type CaseStudySectionProps = {
  id?: string;
  eyebrow?: string;
  title: string;
  description?: string;
  artwork?: { src: string; alt: string };
  facts?: readonly { id: string; label: string; value: string }[];
  chapters?: readonly { id: string; title: string; body: string }[];
};

export function CaseStudySection({
  id,
  eyebrow,
  title,
  description,
  artwork,
  facts = [],
  chapters = [],
}: CaseStudySectionProps) {
  const headingId = `${useId()}-case-study`;
  const image = artwork && isSectionImage(artwork.src) ? artwork : undefined;

  return (
    <SectionFrame
      className="@container min-w-0 bg-background text-foreground"
      context="composed"
      id={id}
      labelledBy={headingId}
      sectionType="case-study"
    >
      <div className="mx-auto grid max-w-[90rem] gap-5 px-5 pt-8 pb-6 @min-[64rem]:gap-10 @min-[64rem]:px-16 @min-[64rem]:pt-12 @min-[64rem]:pb-14">
        <header className="grid min-w-0 gap-3 @min-[64rem]:gap-5">
          {eyebrow && <Eyebrow className="m-0 text-muted-foreground">{eyebrow}</Eyebrow>}
          <SectionHeading
            className="[&_h2]:text-[clamp(2rem,14.33cqi,3rem)] [&_h2]:leading-none [&_p]:text-[1.0625rem] [&_p]:leading-normal @min-[64rem]:[&_h2]:text-[clamp(3rem,6.25cqi,5.125rem)] @min-[64rem]:[&_p]:text-2xl"
            description={description}
            id={headingId}
            level={2}
            title={title}
          />
        </header>
        {(image || facts.length > 0) && (
          <div
            className={cn(
              "grid min-w-0 items-start gap-5 @min-[64rem]:gap-[2.625rem]",
              image && facts.length > 0 && "@min-[64rem]:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]",
            )}
          >
            {image && (
              <div className="aspect-[335/268] overflow-hidden rounded-lg bg-muted @min-[64rem]:aspect-[850/580] @min-[64rem]:rounded-xl">
                {/* biome-ignore lint/performance/noImgElement: This shared UI component displays consumer-provided media without a Next.js dependency. */}
                <img
                  alt={image.alt}
                  className="block size-full object-cover"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  src={image.src}
                />
              </div>
            )}
            {facts.length > 0 && (
              <dl className="m-0 grid min-w-0 grid-cols-2 gap-x-4 gap-y-3 @min-[64rem]:grid-cols-1 @min-[64rem]:gap-0 @min-[64rem]:pt-2">
                {facts.map(({ id: factId, label, value }) => (
                  <div
                    className="grid min-w-0 gap-0.5 @min-[64rem]:gap-1.5 @min-[64rem]:border-t @min-[64rem]:border-border @min-[64rem]:py-4"
                    key={factId}
                  >
                    <dt className="font-mono text-xs leading-normal text-muted-foreground wrap-anywhere">
                      {label}
                    </dt>
                    <dd className="m-0 text-base leading-tight font-medium wrap-anywhere @min-[64rem]:text-[1.4375rem]">
                      {value}
                    </dd>
                  </div>
                ))}
              </dl>
            )}
          </div>
        )}
        {chapters.length > 0 && (
          <div className="grid min-w-0 gap-6 @min-[64rem]:grid-cols-3 @min-[64rem]:gap-9">
            {chapters.map(({ id: chapterId, title: chapterTitle, body }) => (
              <div
                className="grid min-w-0 content-start gap-2 @min-[64rem]:gap-3.5"
                key={chapterId}
              >
                <Separator className="mb-2 bg-foreground/60" />
                <h3 className="m-0 text-[1.625rem] leading-tight font-semibold tracking-tight wrap-anywhere @min-[64rem]:text-[2rem]">
                  {chapterTitle}
                </h3>
                <p className="m-0 text-[1.0625rem] leading-normal text-muted-foreground wrap-anywhere @min-[64rem]:text-[1.1875rem]">
                  {body}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </SectionFrame>
  );
}
