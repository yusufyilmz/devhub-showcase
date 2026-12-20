"use client";

import { type ReactNode, useState } from "react";

import { ArrowUpRight } from "lucide-react";

import type { PageForgeSectionNode } from "@internal/types/page";
import { Button } from "@mydevstudio/ui/button";
import { Card, CardContent, CardProject } from "@mydevstudio/ui/card";
import { CardTextReveal } from "@mydevstudio/ui/card-text-reveal";
import { type CardTool, CardTools } from "@mydevstudio/ui/card-tools";
import { HoverCard, HoverCardContent, HoverCardTrigger } from "@mydevstudio/ui/hover-card";
import { RevealCard } from "@mydevstudio/ui/reveal-card";

type Node = Extract<PageForgeSectionNode, { kind: "card" | "service" }>;
type Props = {
  actions: ReactNode;
  children: ReactNode;
  description?: string;
  fallbackTitle: string;
  featured?: boolean;
  headingLevel?: 2 | 3;
  media?: ReactNode;
  surface?: Node["card"];
  title?: string;
  tools?: Node["actions"];
};

// Keep every original action unless the entire row can be represented as tool links.
function toolLinks(actions: Node["actions"]) {
  const labels = new Set<string>();
  const tools: CardTool[] = [];
  for (const action of actions ?? []) {
    const links = "items" in action ? action.items : [action];
    for (const link of links) {
      if (
        link.destination.type !== "external" ||
        link.newTab ||
        ("disabled" in link && link.disabled) ||
        labels.has(link.label)
      )
        return [];
      labels.add(link.label);
      tools.push({ href: link.destination.url, icon: <ArrowUpRight />, label: link.label });
    }
  }
  return tools;
}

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

function cardProps(surface: Node["card"], featured: boolean | undefined) {
  const {
    presentation: _presentation,
    accentGradient,
    fontStyle,
    theme: _theme,
    ...appearance
  } = surface ?? {};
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
      const links = toolLinks(tools);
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
