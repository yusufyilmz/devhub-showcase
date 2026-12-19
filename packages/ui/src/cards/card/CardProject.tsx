import { Children, type ReactNode } from "react";

import { cn } from "@shared/theme/cn";

import { buttonVariants } from "../../actions/button";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  CarouselStatus,
} from "../../collections/carousel";
import { Avatar } from "../../feedback/avatar";
import { Typography } from "../../typography/typography";
import { Card } from "./Card";
import type { CardProps } from "./types";

export type CardProjectMedia = "none" | "single" | "carousel";

export type CardProjectProps = Omit<CardProps, "children" | "layout" | "title"> & {
  /** Figma `Title`. */
  title: ReactNode;
  /** Follow the containing section heading without changing typography. */
  headingLevel?: 2 | 3;
  /** Figma `Description`. */
  description?: ReactNode;
  /** Figma `Show description`. */
  showDescription?: boolean;
  /** Figma `Show team`. The team line is hidden by default. */
  showTeam?: boolean;
  /** Team members or roles shown under the copy. */
  team?: ReactNode;
  /** Team avatars, shown as an overlapping group. */
  avatars?: readonly { alt?: string; initials: string; src?: string }[];
  /** Figma `Show case study`. */
  showCaseStudy?: boolean;
  /** Link to the case study. */
  caseStudyHref?: string;
  caseStudyLabel?: string;
  /** Figma `Show project link`. */
  showProjectLink?: boolean;
  /** Link to the live project. */
  projectHref?: string;
  projectLabel?: string;
  /** Extra content under the actions. */
  children?: ReactNode;
  /** Figma `Media`: none, one image, or a carousel with previous and next controls. */
  media?: CardProjectMedia;
  /** Figma `Image` slot. `single` shows the first; `carousel` shows all. */
  images?: ReactNode[];
};

const frameClass = "aspect-video w-full overflow-hidden [&>*]:size-full [&_img]:object-cover";
const controlClass = "absolute top-1/2 -translate-y-1/2 rounded-full bg-card/90";

function ProjectMedia({ images, media }: { images: ReactNode[]; media: CardProjectMedia }) {
  if (media === "none" || images.length === 0) return null;
  if (media === "single") {
    return (
      <div className={frameClass} data-media={media}>
        {images[0]}
      </div>
    );
  }
  return (
    <Carousel aria-label="Project images" className="gap-0" data-media={media} tabIndex={0}>
      <div className="relative">
        <CarouselContent className="ml-0">
          {Children.map(images, (image) => (
            <CarouselItem className="pl-0">
              <div className={frameClass}>{image}</div>
            </CarouselItem>
          ))}
        </CarouselContent>
        {images.length > 1 ? (
          <>
            <CarouselPrevious className={cn(controlClass, "left-2")} />
            <CarouselNext className={cn(controlClass, "right-2")} />
            <CarouselStatus className="absolute inset-x-0 bottom-2 justify-center [&>span]:sr-only" />
          </>
        ) : null}
      </div>
    </Carousel>
  );
}

function ProjectActions({ links }: { links: { href: string; label: string; primary: boolean }[] }) {
  if (links.length === 0) return null;
  return (
    <div className="flex flex-wrap gap-s">
      {links.map((link) => (
        <a
          className={buttonVariants({
            appearance: "classic",
            size: "sm",
            // `default` is the compact filled type, so both links share one height.
            variant: link.primary ? "default" : "outline",
          })}
          href={link.href}
          key={link.label}
        >
          {link.label}
        </a>
      ))}
    </div>
  );
}

/**
 * Project summary on the Card family: media on top, then the copy, the team and the actions. The
 * actions are plain anchors that look like buttons, so they keep the browser's link behaviour.
 */
export function CardProject({
  avatars = [],
  caseStudyHref,
  caseStudyLabel = "Read case study",
  children,
  className,
  description,
  headingLevel = 3,
  images = [],
  media = "none",
  projectHref,
  projectLabel = "View project",
  showCaseStudy = true,
  showDescription = true,
  showProjectLink = true,
  showTeam = false,
  team,
  title,
  ...props
}: CardProjectProps) {
  const links = [
    showCaseStudy && caseStudyHref
      ? { href: caseStudyHref, label: caseStudyLabel, primary: false }
      : null,
    showProjectLink && projectHref
      ? { href: projectHref, label: projectLabel, primary: true }
      : null,
  ].filter((link) => link !== null);

  return (
    <Card {...props} className={cn("gap-0 overflow-hidden p-0", className)}>
      <div className="flex flex-col" data-slot="card-project">
        <ProjectMedia images={images} media={media} />
        <div className="flex flex-col items-start gap-sm p-md wrap-anywhere">
          <Typography
            as={headingLevel === 2 ? "h2" : "h3"}
            className="text-lg font-semibold leading-5 tracking-tight"
            variant="inherit"
          >
            {title}
          </Typography>
          {showDescription && description ? (
            <Typography
              as="p"
              className="text-sm leading-5 text-muted-foreground"
              variant="inherit"
            >
              {description}
            </Typography>
          ) : null}
          {avatars.length > 0 ? (
            <div className="flex -space-x-2">
              {avatars.map((avatar) => (
                <Avatar
                  alt={avatar.alt}
                  className="ring-2 ring-card"
                  initials={avatar.initials}
                  key={avatar.src ?? avatar.initials}
                  src={avatar.src}
                />
              ))}
            </div>
          ) : null}
          {showTeam && team ? (
            <Typography as="p" className="text-xs text-muted-foreground" variant="inherit">
              {team}
            </Typography>
          ) : null}
          <ProjectActions links={links} />
          {children}
        </div>
      </div>
    </Card>
  );
}
