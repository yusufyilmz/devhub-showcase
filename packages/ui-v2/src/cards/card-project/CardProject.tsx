import { Children, type ReactNode } from "react";

import { cn } from "cn";

import { Card, type CardProps } from "../card";

export type CardProjectMedia = "none" | "single" | "carousel";

export type CardProjectProps = Omit<CardProps, "children" | "layout" | "title"> & {
  /** Figma `Title`. */
  title: ReactNode;
  /** Figma `Description`. */
  description?: ReactNode;
  /** Figma `Show description`. */
  showDescription?: boolean;
  /** Figma `Show team`. The team line is hidden by default. */
  showTeam?: boolean;
  /** Team members or roles shown under the copy. */
  team?: ReactNode;
  /** Figma `Show case study`. */
  showCaseStudy?: boolean;
  /** Link to the case study. */
  caseStudyHref?: string;
  /** Figma `Show project link`. */
  showProjectLink?: boolean;
  /** Link to the live project. */
  projectHref?: string;
  /** Figma `Media`: none, one image, or a scroll-snap carousel of images. */
  media?: CardProjectMedia;
  /** Figma `Image` slot. `single` shows the first; `carousel` shows all. */
  images?: ReactNode[];
};

/**
 * Project summary on the Card family. Its links are plain anchors, so they keep the browser's
 * default focus and touch behaviour. The carousel scrolls natively and can be used with a keyboard.
 */
export function CardProject({
  caseStudyHref,
  className,
  description,
  images = [],
  media = "none",
  projectHref,
  showCaseStudy = true,
  showDescription = true,
  showProjectLink = true,
  showTeam = false,
  team,
  title,
  ...props
}: CardProjectProps) {
  const visibleImages = media === "single" ? images.slice(0, 1) : images;
  const hasLinks = (showCaseStudy && caseStudyHref) || (showProjectLink && projectHref);

  return (
    <Card
      className={cn("gap-3", className)}
      description={description}
      layout="stack"
      showDescription={showDescription}
      title={title}
      {...props}
    >
      <div className="flex flex-col gap-3" data-slot="card-project">
        {media === "carousel" && visibleImages.length > 0 ? (
          <section
            aria-label="Project images"
            className="flex snap-x snap-mandatory gap-3 overflow-x-auto rounded-lg focus-visible:outline-2 focus-visible:outline-ring"
            data-media={media}
            // biome-ignore lint/a11y/noNoninteractiveTabindex: A scrollable region must take focus so keyboard users can scroll it (WCAG 2.1.1).
            tabIndex={0}
          >
            {Children.map(visibleImages, (image) => (
              <div className="w-full shrink-0 snap-start overflow-hidden rounded-lg">{image}</div>
            ))}
          </section>
        ) : null}
        {media === "single" && visibleImages.length > 0 ? (
          <div className="overflow-hidden rounded-lg" data-media={media}>
            {visibleImages}
          </div>
        ) : null}
        {showTeam && team ? <p className="text-xs text-muted-foreground">{team}</p> : null}
        {hasLinks ? (
          <div className="flex flex-wrap gap-4 text-sm font-medium">
            {showCaseStudy && caseStudyHref ? (
              <a
                className="text-primary underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-ring"
                href={caseStudyHref}
              >
                Case study
              </a>
            ) : null}
            {showProjectLink && projectHref ? (
              <a
                className="text-primary underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-ring"
                href={projectHref}
              >
                View project
              </a>
            ) : null}
          </div>
        ) : null}
      </div>
    </Card>
  );
}
