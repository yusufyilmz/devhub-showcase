import type { ComponentProps, ReactNode } from "react";

import { cn } from "cn";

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
  author?: { name: ReactNode; subtitle?: ReactNode };
  /** Figma `Show author`. */
  showAuthor?: boolean;
  /** Figma `Metadata`, such as a reading time. */
  metadata?: ReactNode;
  /** Figma `Show metadata`. */
  showMetadata?: boolean;
};

const sizeClasses: Record<CardContentSize, { text: string; title: string }> = {
  lg: { text: "gap-4 p-6", title: "text-lg leading-7" },
  md: { text: "gap-3 p-4", title: "text-base leading-6" },
  sm: { text: "gap-2 p-3", title: "text-sm leading-5" },
  xl: { text: "gap-5 p-8", title: "text-xl leading-8" },
};

const treatmentClasses: Record<CardContentTreatment, string> = {
  "default-empty": "border-border bg-card",
  "default-media": "border-border bg-card",
  gradient: "border-border bg-gradient-to-br from-card to-muted",
  minimal: "border-transparent bg-transparent",
  solid: "border-transparent bg-primary text-primary-foreground",
};

const scrimClasses: Record<Exclude<CardContentOverlay, "none">, string> = {
  gradient: "bg-gradient-to-t from-background via-background/40 to-transparent",
  heavy: "bg-gradient-to-t from-background/85 to-transparent",
  light: "bg-gradient-to-t from-background/30 to-transparent",
  medium: "bg-gradient-to-t from-background/60 to-transparent",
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

function CardContentByline({
  author,
  metadata,
}: {
  author?: CardContentProps["author"];
  metadata?: ReactNode;
}) {
  if (!author && !metadata) return null;
  return (
    <footer className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
      {author ? (
        <span className="flex flex-col">
          <span className="font-medium text-foreground">{author.name}</span>
          {author.subtitle ? <span>{author.subtitle}</span> : null}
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

  const text = (
    <div
      className={cn(
        "flex min-w-0 flex-1 flex-col",
        sizing.text,
        layout === "overlay" && "relative mt-auto justify-end",
        tone === "media" ? "text-foreground" : "text-card-foreground",
      )}
      data-slot="card-content-text"
    >
      {title ? <h3 className={cn("font-semibold", sizing.title)}>{title}</h3> : null}
      {showDescription && description ? (
        <p className="text-sm leading-5 text-muted-foreground">{description}</p>
      ) : null}
      {children}
      <CardContentByline
        author={showAuthor ? author : undefined}
        metadata={showMetadata ? metadata : undefined}
      />
    </div>
  );

  return (
    <article
      className={cn(
        "flex min-w-0 overflow-hidden rounded-xl border text-card-foreground",
        layout === "overlay" && "relative min-h-48 flex-col",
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
    </article>
  );
}
