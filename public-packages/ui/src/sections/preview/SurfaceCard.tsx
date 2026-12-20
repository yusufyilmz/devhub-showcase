"use client";

import { type ReactNode, useState } from "react";

import { ArrowUpRight } from "lucide-react";

import { Button } from "../../actions/button";
import {
  Card,
  CardContent,
  type CardContentProps,
  CardProject,
  type CardProps,
} from "../../cards/card";
import { CardTextReveal } from "../../cards/card-text-reveal";
import { CardTools } from "../../cards/card-tools";
import { RevealCard } from "../../cards/reveal-card";
import type { BackgroundColorToken } from "../../layout/background/types";
import { HoverCard, HoverCardContent, HoverCardTrigger } from "../../overlays/hover-card";

type Presentation =
  | ({ kind: "content"; descriptionRole?: "author" | "metadata" } & Pick<
      CardContentProps,
      "layout" | "overlay" | "size" | "tone" | "treatment"
    >)
  | { kind: "project"; descriptionRole?: "team" }
  | { kind: "reveal"; defaultOpen?: boolean; style?: "quiet" | "standard" | "rich" }
  | { kind: "text"; defaultOpen?: boolean }
  | { kind: "tools" }
  | { kind: "hover"; width?: "default" | "wide" };

type Surface = Pick<
  CardProps,
  | "accent"
  | "accentSize"
  | "allowOverflow"
  | "appearance"
  | "backdrop"
  | "borderEffect"
  | "composition"
  | "effect"
  | "fullWidth"
  | "hoverEffect"
  | "interaction"
  | "layout"
  | "lighting"
  | "material"
  | "motion"
  | "motionDelay"
  | "pattern"
  | "shimmer"
  | "showBody"
  | "showDescription"
  | "spotlight"
  | "type"
> & {
  presentation?: Presentation;
  accentGradient?: { from?: BackgroundColorToken; to?: BackgroundColorToken };
  fontStyle?: "normal" | "italic";
};
type Props = {
  actions: ReactNode;
  children: ReactNode;
  description?: string;
  fallbackTitle: string;
  featured?: boolean;
  headingLevel?: 2 | 3;
  media?: ReactNode;
  surface?: Surface;
  title?: string;
  tools?: readonly { href: string; label: string }[];
};

// Keep the authored copy and actions on the page even when the preview is closed.
function CardPreview({
  title,
  description,
  width,
}: Pick<Props, "title" | "description"> & { width?: "default" | "wide" }) {
  const [open, setOpen] = useState(false);
  return (
    <HoverCard onOpenChange={setOpen} open={open}>
      <HoverCardTrigger asChild>
        <Button
          aria-expanded={open}
          className="h-auto whitespace-normal text-left"
          data-card-preview=""
          onClick={() => setOpen(!open)}
          type="button"
          variant="link"
        >
          {title}
        </Button>
      </HoverCardTrigger>
      <HoverCardContent className="max-w-[calc(100vw-2rem)] wrap-anywhere" width={width}>
        <strong>{title}</strong>
        {description && <p>{description}</p>}
      </HoverCardContent>
    </HoverCard>
  );
}

function cardProps(surface: Surface | undefined, featured: boolean | undefined) {
  const { presentation: _presentation, accentGradient, fontStyle, ...appearance } = surface ?? {};
  return {
    ...appearance,
    accentGradient: accentGradient
      ? `linear-gradient(90deg, var(--${accentGradient.from ?? "primary"}), var(--${accentGradient.to ?? "accent"}))`
      : undefined,
    className:
      featured && appearance.shimmer
        ? "isolate motion-shimmer after:-z-1 after:[animation-duration:calc(1.2s*var(--motion-decor,1))] after:[animation-delay:var(--transition-medium)] motion-reduce:after:animate-none"
        : undefined,
    "data-featured-offer": featured || undefined,
    shimmer: !featured && appearance.shimmer,
    style: { fontStyle },
  };
}

function descriptionSlot(role: "author" | "metadata" | "team" | undefined, text?: string) {
  if (role === "author" && text) return { author: { name: text } };
  if (role === "metadata") return { metadata: text };
  if (role === "team") return { showTeam: true, team: text };
  return { description: text };
}

export function SurfaceCard({
  surface,
  featured,
  headingLevel,
  media,
  title,
  fallbackTitle,
  description,
  actions,
  children,
  tools,
}: Props) {
  const props = cardProps(surface, featured);
  const presentation = surface?.presentation;
  if (!presentation || props.showBody === false)
    return (
      <Card {...props} description={description} title={title}>
        {media}
        {children}
        {actions}
      </Card>
    );

  const heading = title ?? fallbackTitle;
  const subtitle = props.showDescription === false ? undefined : description;
  const image = media && (
    <div className="size-full [&_[data-slot=media]]:size-full" data-slot="collection-media">
      {media}
    </div>
  );
  const body = (children || actions) && (
    <div className="grid min-w-0 gap-sm">
      {children}
      {actions}
    </div>
  );
  switch (presentation.kind) {
    case "content": {
      const { descriptionRole, kind: _kind, ...options } = presentation;
      return (
        <Card {...props}>
          <CardContent
            {...options}
            {...descriptionSlot(descriptionRole, subtitle)}
            media={image}
            title={heading}
          >
            {body}
          </CardContent>
        </Card>
      );
    }
    case "project":
      return (
        <CardProject
          {...props}
          {...descriptionSlot(presentation.descriptionRole, subtitle)}
          headingLevel={headingLevel}
          images={image ? [image] : []}
          media={image ? "single" : "none"}
          title={heading}
        >
          {body}
        </CardProject>
      );
    case "text":
      return (
        <Card {...props}>
          <CardTextReveal
            className="border-0 bg-transparent text-inherit shadow-none"
            defaultOpen={presentation.defaultOpen}
            title={heading}
          >
            <div className="grid min-w-0 gap-sm">
              {subtitle && <p>{subtitle}</p>}
              {media}
              {body}
            </div>
          </CardTextReveal>
        </Card>
      );
    case "reveal":
      return (
        <Card {...props}>
          <RevealCard
            defaultExpanded={presentation.defaultOpen}
            details={body}
            heading={heading}
            intro={presentation.style !== "rich" ? media : undefined}
            media={media}
            mode={presentation.style ?? "quiet"}
            shimmer={false}
            subject={heading}
            subtitle={subtitle}
          />
        </Card>
      );
    case "tools": {
      const links = (tools ?? []).map((tool) => ({ ...tool, icon: <ArrowUpRight /> }));
      return (
        <Card {...props}>
          <div className="grid min-w-0 gap-sm">
            <CardTools
              className="border-0 bg-transparent p-0 text-inherit shadow-none"
              description={subtitle}
              title={heading}
              tools={links}
            />
            {media}
            {children}
            {!links.length && actions}
          </div>
        </Card>
      );
    }
    case "hover":
      return (
        <Card
          {...props}
          description={subtitle}
          title={<CardPreview description={subtitle} title={heading} width={presentation.width} />}
        >
          <div className="grid min-w-0 gap-sm">
            {media}
            {body}
          </div>
        </Card>
      );
  }
}
