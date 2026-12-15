import type { ComponentProps, ReactNode } from "react";

import { cn } from "@shared/theme/cn";

import { Avatar } from "../../feedback/avatar";
import { Typography } from "../../typography/typography";

export type CardContentLayout = "overlay" | "split" | "stacked";
export type CardContentSize = "sm" | "md" | "lg" | "xl";
export type CardContentTone = "semantic" | "media";
export type CardContentTreatment =
  | "default-empty"
  | "default-media"
  | "solid"
  | "gradient"
  | "minimal";
export type CardContentOverlay = "none" | "light" | "medium" | "heavy" | "gradient";

export type CardContentProps = Omit<ComponentProps<"article">, "title"> & {
  /** Figma `layout`: copy over the media, beside it, or below it. */
  layout?: CardContentLayout;
  /** Figma `size`: padding and title scale. */
  size?: CardContentSize;
  /** Figma `tone`: `media` sets the copy for use over an image. */
  tone?: CardContentTone;
  /** Figma `treatment`: the surface behind the content. */
  treatment?: CardContentTreatment;
  /** Figma `overlay` (Media scrim): a readable wash over the media. Only used with `layout="overlay"`. */
  overlay?: CardContentOverlay;
  /** Figma `Media` slot. */
  media?: ReactNode;
  title?: ReactNode;
  /** Figma `Description`. */
  description?: ReactNode;
  /** Figma `Show description`. */
  showDescription?: boolean;
  /** Figma `Author name` and `Author subtitle`. */
  author?: { avatar?: string; name: string; subtitle?: ReactNode };
  /** Figma `Show author`. */
  showAuthor?: boolean;
  /** Figma `Metadata`, such as a reading time. */
  metadata?: ReactNode;
  /** Figma `Show metadata`. */
  showMetadata?: boolean;
  /** Makes the whole card a link. */
  href?: string;
};

const sizeClasses = {
  lg: { height: "min-h-96", padding: "p-lg", title: "text-2xl leading-7.75" },
  md: { height: "min-h-80", padding: "p-md", title: "text-xl leading-6.5" },
  sm: { height: "min-h-64", padding: "p-sm", title: "text-lg leading-5.75" },
  xl: { height: "min-h-112", padding: "p-xl", title: "text-2xl leading-7.75" },
};

const treatmentClasses: Record<CardContentTreatment, string> = {
  "default-empty": "border-border bg-card shadow-md",
  "default-media": "border-border bg-card shadow-md",
  gradient: "border-border bg-gradient-to-br from-card to-muted shadow-md",
  minimal: "border-transparent bg-transparent",
  solid: "border-transparent bg-primary text-primary-foreground shadow-md",
};

// Photo scrims are black in both modes, because the copy over them is always white.
const scrimClasses: Record<Exclude<CardContentOverlay, "none">, string> = {
  gradient: "bg-linear-to-t from-(--clr-black)/80 via-(--clr-black)/20 to-transparent",
  heavy: "bg-(--clr-black)/60",
  light: "bg-(--clr-black)/20",
  medium: "bg-(--clr-black)/40",
};

function CardContentMedia({
  layout,
  media,
  overlay,
}: {
  layout: CardContentLayout;
  media: ReactNode;
  overlay: CardContentOverlay;
}) {
  return (
    <div
      className={cn(
        "overflow-hidden",
        layout === "overlay" && "absolute inset-0",
        layout === "split" && "w-2/5 shrink-0",
        layout === "stacked" && "aspect-video w-full",
      )}
      data-slot="card-content-media"
    >
      {media}
      {layout === "overlay" && overlay !== "none" ? (
        <span
          aria-hidden
          className={cn("absolute inset-0", scrimClasses[overlay])}
          data-slot="card-content-scrim"
        />
      ) : null}
    </div>
  );
}

function initialsOf(name: string) {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => word[0])
    .join("");
}

/** Text colours for the surface the copy sits on. */
function copyTone(overMedia: boolean, treatment: CardContentTreatment) {
  if (overMedia)
    return { muted: "text-(color:--clr-white)/85", strong: "text-(color:--clr-white)" };
  if (treatment === "solid") {
    return { muted: "text-primary-foreground", strong: "text-primary-foreground" };
  }
  return { muted: "text-muted-foreground", strong: "text-foreground" };
}

function CardContentByline({
  author,
  metadata,
  tone,
}: {
  author?: CardContentProps["author"];
  metadata?: ReactNode;
  tone: { muted: string; strong: string };
}) {
  if (!author && !metadata) return null;
  return (
    <footer className={cn("flex flex-wrap items-center justify-between gap-s text-xs", tone.muted)}>
      {author ? (
        <span className="flex items-center gap-s">
          <Avatar aria-hidden="true" initials={initialsOf(author.name)} src={author.avatar} />
          <span className="flex flex-col gap-0.5">
            <span className={cn("text-sm font-semibold leading-4.5", tone.strong)}>
              {author.name}
            </span>
            {author.subtitle ? <span>{author.subtitle}</span> : null}
          </span>
        </span>
      ) : null}
      {metadata ? <span>{metadata}</span> : null}
    </footer>
  );
}

/**
 * Media-led content card. `layout` decides whether the copy sits over the media, beside it or
 * below it. The scrim keeps overlay copy readable, and the copy is always in the DOM, so no
 * reader loses information.
 */
export function CardContent({
  author,
  className,
  description,
  href,
  layout = "stacked",
  media,
  metadata,
  overlay = "none",
  showAuthor = true,
  showDescription = true,
  showMetadata = true,
  size = "md",
  tone = "semantic",
  title,
  treatment = "default-empty",
  children,
  ...props
}: CardContentProps) {
  const sizing = sizeClasses[size];
  const overMedia = layout === "overlay" && overlay !== "none" && Boolean(media);
  const colors = copyTone(overMedia, treatment);

  const byline = (
    <CardContentByline
      author={showAuthor ? author : undefined}
      metadata={showMetadata ? metadata : undefined}
      tone={colors}
    />
  );

  const text = (
    <div
      className={cn(
        "flex min-w-0 flex-1 flex-col",
        sizing.padding,
        layout === "stacked" ? "gap-md" : "gap-s",
        layout === "overlay" && "relative",
        tone === "media" && !overMedia ? "text-foreground" : colors.strong,
      )}
      data-slot="card-content-text"
    >
      {layout === "split" ? null : byline}
      <div className={cn("flex flex-col gap-s", layout === "overlay" && "mt-auto")}>
        {title ? (
          <Typography
            as="h3"
            className={cn("font-semibold tracking-tight", sizing.title)}
            variant="inherit"
          >
            {title}
          </Typography>
        ) : null}
        {showDescription && description ? (
          <Typography
            as="p"
            className={cn(
              size === "sm" ? "text-xs leading-4" : "text-sm leading-4.5",
              colors.muted,
            )}
            variant="inherit"
          >
            {description}
          </Typography>
        ) : null}
        {children}
      </div>
      {layout === "split" ? byline : null}
    </div>
  );

  return (
    <article
      className={cn(
        "group relative flex min-w-0 overflow-hidden rounded-xl border text-card-foreground",
        layout === "overlay" && ["flex-col", sizing.height],
        layout === "split" && "flex-row",
        layout === "stacked" && "flex-col",
        treatmentClasses[treatment],
        className,
      )}
      data-layout={layout}
      data-overlay={overlay}
      data-size={size}
      data-slot="card-content"
      data-tone={tone}
      data-treatment={treatment}
      {...props}
    >
      {media ? <CardContentMedia layout={layout} media={media} overlay={overlay} /> : null}
      {text}
      {href ? (
        <a
          className="absolute inset-0 z-10 rounded-xl focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring"
          href={href}
        >
          <span className="sr-only">{title}</span>
        </a>
      ) : null}
    </article>
  );
}
