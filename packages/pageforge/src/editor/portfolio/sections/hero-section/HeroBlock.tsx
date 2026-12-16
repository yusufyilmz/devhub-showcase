import "./hero-block.css";

import type { ReactNode } from "react";

import { cn } from "cn";

import { HeroSurface } from "../../chrome/hero/hero-surface";
import type { HeroBlockProps } from "./types";

export function HeroBlock({
  title,
  headingId,
  headingLevel: Heading = "h2",
  eyebrow,
  description,
  actions,
  notes,
  visual,
  variant = "standard",
  layout,
  background,
  className,
  children,
  ...props
}: HeroBlockProps) {
  const landing = variant === "landing";
  const cinematic = !landing && layout === "hero-cinematic";
  const centered = !landing && layout === "hero-centered";
  const cover = !landing && layout === "hero-cover";
  const split = !landing && !layout && Boolean(visual);
  const imageCover = cover && Boolean(visual);
  const copy = (
    <HeroCopy
      actions={actions}
      cinematic={cinematic}
      description={description}
      eyebrow={eyebrow}
      headingId={headingId}
      headingLevel={Heading}
      imageCover={imageCover}
      landing={landing}
      notes={notes}
      title={title}
    />
  );
  return (
    <section
      aria-labelledby={headingId}
      className={cn(sectionClassName({ centered, landing, split }), className)}
      {...props}
    >
      {cinematic ? (
        <HeroSurface {...background} variant="cinematic">
          {copy}
        </HeroSurface>
      ) : (
        <HeroPanel
          centered={centered}
          cover={cover}
          imageCover={imageCover}
          landing={landing}
          visual={visual}
        >
          {copy}
        </HeroPanel>
      )}
      {!cover && !cinematic && <HeroVisual centered={centered} visual={visual} />}
      {children}
    </section>
  );
}

function sectionClassName({
  landing,
  split,
  centered,
}: {
  landing: boolean;
  split: boolean;
  centered: boolean;
}) {
  return cn(
    landing ? "home-container home-hero" : "grid min-w-0 items-center gap-lg md:gap-xl",
    split && "md:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]",
    centered && "justify-items-center text-center",
  );
}

function HeroPanel({
  centered,
  children,
  cover,
  imageCover,
  landing,
  visual,
}: {
  centered: boolean;
  children: ReactNode;
  cover: boolean;
  imageCover: boolean;
  landing: boolean;
  visual: HeroBlockProps["visual"];
}) {
  return (
    <div
      className={cn(
        landing ? "home-hero-copy" : "grid min-w-0 gap-md",
        centered && "justify-items-center",
        cover && COVER_CLASS_NAME,
        imageCover && "text-white",
      )}
    >
      {imageCover && (
        <div className="absolute inset-0 -z-10 [&_.work-media]:h-full [&_img]:h-full [&_img]:w-full [&_img]:rounded-none [&_img]:object-cover">
          {visual}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-linear-to-t from-black/90 via-black/45 to-black/15"
          />
        </div>
      )}
      {children}
    </div>
  );
}

const COVER_CLASS_NAME =
  "relative isolate min-h-[20rem] content-end overflow-hidden rounded-xl border border-border/70 bg-linear-to-br from-card to-muted/40 p-lg sm:min-h-[27rem] sm:p-xl";

function HeroVisual({ centered, visual }: { centered: boolean; visual: HeroBlockProps["visual"] }) {
  return centered && visual ? <div className="w-full max-w-[65rem]">{visual}</div> : visual;
}

function HeroCopy({
  actions,
  description,
  eyebrow,
  headingId,
  headingLevel: Heading = "h2",
  imageCover,
  cinematic,
  landing,
  notes,
  title,
}: Pick<
  HeroBlockProps,
  "actions" | "description" | "eyebrow" | "headingId" | "headingLevel" | "notes" | "title"
> & {
  imageCover: boolean;
  cinematic: boolean;
  landing: boolean;
}) {
  return (
    <>
      {eyebrow && (
        <p
          className={cn(
            landing ? "home-eyebrow" : "text-sm font-semibold",
            !landing && !cinematic && "text-primary",
          )}
        >
          {eyebrow}
        </p>
      )}
      <Heading className={headingClassName({ cinematic, landing })} id={headingId}>
        {title}
      </Heading>
      {description && (
        <p className={descriptionClassName({ cinematic, imageCover, landing })}>{description}</p>
      )}
      {actions && (
        <div
          className={cn(
            landing ? "home-hero-actions" : "flex flex-wrap items-center gap-s",
            cinematic && "justify-center",
          )}
        >
          {actions}
        </div>
      )}
      {notes && (
        <div
          className={cn(
            landing ? "home-hero-notes" : "text-sm",
            !landing && !cinematic && "text-muted-foreground",
          )}
        >
          {notes}
        </div>
      )}
    </>
  );
}

function headingClassName({ cinematic, landing }: { cinematic: boolean; landing: boolean }) {
  if (cinematic) {
    return "m-0 max-w-[18rem] wrap-anywhere text-4xl font-semibold leading-[1.1] tracking-tight @min-[48rem]:max-w-[25ch] @min-[48rem]:text-6xl @min-[48rem]:leading-[1.06] @min-[64rem]:text-[5.5rem] @min-[64rem]:leading-none";
  }
  if (landing) return undefined;
  return "m-0 max-w-[20ch] text-balance wrap-anywhere text-3xl font-semibold leading-[1.08] tracking-tight sm:text-4xl lg:text-5xl";
}

function descriptionClassName({
  cinematic,
  imageCover,
  landing,
}: {
  cinematic: boolean;
  imageCover: boolean;
  landing: boolean;
}) {
  if (landing) return "home-hero-description";
  return cn(
    "m-0 max-w-[55ch] wrap-anywhere leading-relaxed",
    cinematic && "max-w-3xl @min-[48rem]:text-lg",
    cinematic || imageCover ? "text-white/90" : "text-muted-foreground",
  );
}
