"use client";

import Image from "next/image";
import type { CSSProperties, ReactNode } from "react";

import { cn } from "cn";
import { Braces, ChevronDown, Database, Layers, Terminal, Workflow } from "lucide-react";

import { getPortfolioCopy } from "@shared/config";

import { Button } from "../../buttons/button";
import { StudioButton } from "../../buttons/studio-button";
import { Avatar, AvatarFallback, AvatarGroup, AvatarImage } from "../../components/avatar";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "../../components/carousel";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "../../components/collapsible";
import {
  collapsibleMotionClassName,
  contentCardStyle,
  contentCardStyles,
  disclosureCardStyles,
  overlayVariants,
  revealCardStyles,
  titleSizeClass,
} from "../styles";
import type { useRevealController } from "./effects";
import { accentStyle, patternImage } from "./styles";
import type {
  AccentConfig,
  ContentAuthor,
  ContentOptions,
  HoverOverlayOptions,
  ProjectOptions,
  RevealLabels,
  RevealOptions,
  TextRevealOptions,
  ToolsOptions,
} from "./types";

const tools = [Terminal, Braces, Layers, Workflow, Database];

const defaultLabels: RevealLabels = {
  fullDetails: "Full details",
  hideDetails: "Hide details for",
  hoverDetails: "Hover to explore",
  keyboardDetails: "Show details",
  showDetails: "Show details for",
  tapClose: "Tap to close",
  tapDetails: "Tap for details",
};

type RevealController = ReturnType<typeof useRevealController>;

export function resolveRevealLabels(options: RevealOptions): RevealLabels {
  if (options.labels) return options.labels;
  if (!options.language) return defaultLabels;
  const text = getPortfolioCopy(options.language);
  return {
    fullDetails: text.fullDetails,
    hideDetails: text.hideDetails,
    hoverDetails: text.hoverDetails,
    keyboardDetails: text.keyboardDetails,
    showDetails: text.showDetails,
    tapClose: text.tapClose,
    tapDetails: text.tapDetails,
  };
}

export function RevealBody({
  children,
  expanded,
  options,
  reveal,
}: {
  children?: ReactNode;
  expanded: boolean;
  options: RevealOptions;
  reveal: RevealController;
}) {
  const labels = resolveRevealLabels(options);
  return (
    <>
      <div className={revealCardStyles.element1}>{options.heading}</div>
      {options.brief ? (
        <div aria-hidden={expanded} className={revealCardStyles.element2}>
          <p className={revealCardStyles.element3}>{options.brief}</p>
        </div>
      ) : null}
      <Button
        aria-controls={reveal.detailsId}
        aria-expanded={expanded}
        aria-label={`${expanded ? labels.hideDetails : labels.showDetails} ${options.title}`}
        className={revealCardStyles.element4}
        onClick={reveal.onToggleClick}
        onPointerCancel={reveal.onTogglePointerCancel}
        onPointerDown={reveal.onTogglePointerDown}
        type="button"
        variant="ghost"
      >
        <span className={revealCardStyles.element5}>
          {expanded ? labels.fullDetails : labels.hoverDetails}
        </span>
        <span className={revealCardStyles.element6}>
          {expanded ? labels.tapClose : labels.tapDetails}
        </span>
        <span className={revealCardStyles.element7}>
          {expanded ? labels.fullDetails : labels.keyboardDetails}
        </span>
        <span aria-hidden="true" className={revealCardStyles.element8}>
          ↗
        </span>
      </Button>
      <div
        aria-hidden={!expanded}
        className={revealCardStyles.element9}
        id={reveal.detailsId}
        inert={!expanded}
        onClickCapture={options.pinOnDetailsClick ? reveal.onDetailsClickCapture : undefined}
      >
        <div className={revealCardStyles.element10}>{children}</div>
      </div>
    </>
  );
}

export function TextRevealBody({
  children,
  options,
}: {
  children?: ReactNode;
  options: TextRevealOptions;
}) {
  return (
    <Collapsible>
      <CollapsibleTrigger asChild>
        <Button className={disclosureCardStyles.trigger} type="button" variant="ghost">
          <span className="min-w-0 flex-1 wrap-anywhere">{options.text}</span>
          <ChevronDown aria-hidden="true" className={disclosureCardStyles.chevron} />
        </Button>
      </CollapsibleTrigger>
      <CollapsibleContent className={collapsibleMotionClassName}>
        <div className="border-t border-border/60">
          <div className="space-y-xs px-md pt-3 pb-md text-sm leading-relaxed wrap-anywhere text-muted-foreground">
            <p>{options.revealText}</p>
            {children}
          </div>
        </div>
      </CollapsibleContent>
    </Collapsible>
  );
}

export function HoverOverlayBody({ options }: { options: HoverOverlayOptions }) {
  return (
    <>
      {/* biome-ignore lint/performance/noImgElement: Backgrounds come from the caller. */}
      <img alt="" className="absolute inset-0 -z-20 size-full object-cover" src={options.image} />
      {/* biome-ignore lint/performance/noImgElement: The alternate background is decorative. */}
      <img
        alt=""
        className="absolute inset-0 -z-20 size-full object-cover opacity-0 motion-safe:transition-opacity [@media(hover:hover)_and_(pointer:fine)]:group-hover/image:opacity-100"
        src={options.hoverImage}
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-linear-to-t from-black/95 via-black/65 to-transparent"
      />
      <div className="text-white wrap-anywhere">
        <h3 className="font-semibold text-lg tracking-tight">{options.title}</h3>
        {options.description ? (
          <p className="mt-1 text-sm leading-relaxed text-white/90">{options.description}</p>
        ) : null}
      </div>
    </>
  );
}

export function ToolsBody({ options }: { options: ToolsOptions }) {
  return (
    <>
      <div
        aria-hidden="true"
        className="flex flex-wrap justify-center gap-xs rounded-lg border border-border/60 bg-muted/60 px-sm py-md"
      >
        {tools.map((Icon, index) => (
          <span
            className="grid size-9 place-items-center rounded-md border border-border/60 bg-card text-primary motion-safe:transition-transform motion-safe:[@media(hover:hover)_and_(pointer:fine)]:group-hover/tools:-translate-y-1"
            key={Icon.displayName}
            style={{ transitionDelay: `${index * 40}ms` }}
          >
            <Icon size={18} />
          </span>
        ))}
      </div>
      <div className="space-y-1 wrap-anywhere">
        <h3 className="font-semibold tracking-tight">{options.title}</h3>
        {options.description ? (
          <p className="text-sm leading-relaxed text-muted-foreground">{options.description}</p>
        ) : null}
      </div>
    </>
  );
}

export function ProjectBody({
  children,
  options,
}: {
  children?: ReactNode;
  options: ProjectOptions;
}) {
  const images = options.images ?? [];
  const avatars = options.avatars ?? [];
  return (
    <>
      {images.length > 0 ? <ProjectImages images={images} title={options.title} /> : null}
      <div className={cn("flex flex-col gap-md px-md pb-md", images.length === 0 && "pt-md")}>
        <div className="flex flex-col items-start gap-sm wrap-anywhere">
          <h3 className="text-lg leading-tight font-semibold tracking-tight">{options.title}</h3>
          {options.description ? (
            <p className="text-sm leading-relaxed text-muted-foreground">{options.description}</p>
          ) : null}
          {avatars.length > 0 ? (
            <AvatarGroup>
              {avatars.map((avatar) => (
                <Avatar key={avatar.src ?? avatar.value}>
                  {avatar.src ? <AvatarImage alt={avatar.alt ?? ""} src={avatar.src} /> : null}
                  <AvatarFallback>{avatar.value ?? avatar.alt?.slice(0, 1)}</AvatarFallback>
                </Avatar>
              ))}
            </AvatarGroup>
          ) : null}
        </div>
        <ProjectLinks caseStudyHref={options.caseStudyHref} projectHref={options.projectHref} />
        {children}
      </div>
    </>
  );
}

function ProjectImages({
  images,
  title,
}: {
  images: readonly { alt: string; src: string }[];
  title: string;
}) {
  return (
    <Carousel aria-label={`${title} screenshots`}>
      <CarouselContent className="ml-0">
        {images.map(({ alt, src }) => (
          <CarouselItem className="pl-0" key={src}>
            {/* biome-ignore lint/performance/noImgElement: The component accepts caller-supplied screenshots. */}
            <img alt={alt} className="aspect-video w-full object-cover" loading="lazy" src={src} />
          </CarouselItem>
        ))}
      </CarouselContent>
      {images.length > 1 ? (
        <>
          <CarouselPrevious className="left-2 size-9" />
          <CarouselNext className="right-2 size-9" />
        </>
      ) : null}
    </Carousel>
  );
}

function ProjectLinks({
  caseStudyHref,
  projectHref,
}: {
  caseStudyHref?: string;
  projectHref?: string;
}) {
  if (!caseStudyHref && !projectHref) return null;
  return (
    <div className="flex flex-wrap gap-xs">
      {caseStudyHref ? (
        <StudioButton href={caseStudyHref} variant="outline">
          Read case study
        </StudioButton>
      ) : null}
      {projectHref ? (
        <StudioButton href={projectHref} variant="default">
          View project
        </StudioButton>
      ) : null}
    </div>
  );
}

export function ContentBody({
  children,
  options,
}: {
  children?: ReactNode;
  options: ContentOptions;
}) {
  const text = contentTone(options);
  return (
    <>
      {text.hasMedia ? (
        <div aria-hidden="true" className={overlayVariants({ overlay: options.overlay })} />
      ) : null}
      {options.author && options.layout !== "stacked" && options.layout !== "split" ? (
        <AuthorRow author={options.author} metadata={options.metadata} tone={text} />
      ) : null}
      <div
        className={cn(
          contentCardStyles.contentCard,
          options.layout === "stacked"
            ? contentCardStyles.contentCard2
            : contentCardStyles.contentCard3,
        )}
      >
        {options.author && options.layout === "stacked" ? (
          <AuthorRow author={options.author} metadata={options.metadata} tone={text} />
        ) : null}
        <ContentCopy options={options} tone={text} />
        {children ? <div className={contentCardStyles.element12}>{children}</div> : null}
        {options.layout === "split" && (options.author || options.metadata) ? (
          <AuthorRow author={options.author} compact metadata={options.metadata} tone={text} />
        ) : null}
      </div>
    </>
  );
}

function contentTone(options: ContentOptions) {
  const hasMedia = hasContentMedia(options);
  return {
    hasMedia,
    subtitle: hasMedia ? "text-white/80" : "text-muted-foreground",
    text: hasMedia ? "text-white" : "text-foreground",
  };
}

function hasContentMedia(options: ContentOptions) {
  if (
    options.variant === "gradient" ||
    options.variant === "solid" ||
    options.variant === "minimal"
  ) {
    return false;
  }
  return Boolean(options.backgroundImage);
}

function ContentCopy({
  options,
  tone,
}: {
  options: ContentOptions;
  tone: { subtitle: string; text: string };
}) {
  const size = options.size ?? "md";
  return (
    <div className={contentCardStyles.element10}>
      <h1 className={cn(contentCardStyles.contentCardCopy, titleSizeClass(size), tone.text)}>
        {options.title}
      </h1>
      {options.description ? (
        <p
          className={cn(
            contentCardStyles.contentCardCopy2,
            size === "sm" ? contentCardStyles.contentCardCopy3 : contentCardStyles.contentCardCopy4,
            tone.subtitle,
          )}
        >
          {options.description}
        </p>
      ) : null}
    </div>
  );
}

function AuthorRow({
  author,
  compact = false,
  metadata,
  tone,
}: {
  author?: ContentAuthor;
  compact?: boolean;
  metadata?: string;
  tone: { subtitle: string; text: string };
}) {
  return (
    <div className={compact ? contentCardStyles.element8 : contentCardStyles.element3}>
      {author ? <AuthorAvatar author={author} compact={compact} /> : null}
      {author ? (
        <div className={compact ? undefined : contentCardStyles.element4}>
          <p
            className={cn(
              compact ? contentCardStyles.splitAuthor : contentCardStyles.overlayAuthor,
              tone.text,
            )}
          >
            {author.name}
          </p>
          {author.subtitle ? (
            <p
              className={cn(
                compact ? contentCardStyles.splitAuthor2 : contentCardStyles.overlayAuthor2,
                tone.subtitle,
              )}
            >
              {author.subtitle}
            </p>
          ) : null}
        </div>
      ) : null}
      {metadata ? (
        <p className={cn(contentCardStyles.overlayAuthor3, tone.subtitle)}>{metadata}</p>
      ) : null}
    </div>
  );
}

function AuthorAvatar({ author, compact }: { author: ContentAuthor; compact: boolean }) {
  if (!author.avatar) {
    const initials = author.name
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((word) => word[0])
      .join("")
      .toUpperCase();
    return (
      <Avatar aria-hidden="true" size={compact ? "sm" : "default"}>
        <AvatarFallback>{initials}</AvatarFallback>
      </Avatar>
    );
  }
  return (
    <Image
      alt={`${author.name} avatar`}
      className={compact ? contentCardStyles.element1 : contentCardStyles.element2}
      height={compact ? 32 : 40}
      src={author.avatar}
      width={compact ? 32 : 40}
    />
  );
}

export function AccentLayer({ accent, duration }: { accent: AccentConfig; duration: number }) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute z-10"
      data-card-accent=""
      style={accentStyle(accent, duration)}
    />
  );
}

export function PatternLayer({ pattern }: { pattern: "dots" | "grid" }) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -z-10"
      data-card-pattern={pattern}
      style={{
        backgroundImage: patternImage(pattern),
        backgroundPosition: "center",
        backgroundSize: "20px 20px",
        opacity: 0.35,
      }}
    />
  );
}

export function contentSurfaceStyle(
  options: ContentOptions | undefined,
  style: CSSProperties | undefined,
): CSSProperties | undefined {
  if (!options) return style;
  return contentCardStyle(
    style,
    options.backgroundImage,
    options.backgroundColor,
    options.variant ?? "default",
  );
}
