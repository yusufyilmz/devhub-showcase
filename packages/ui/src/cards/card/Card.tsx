"use client";

import type {
  ComponentProps,
  CSSProperties,
  KeyboardEvent,
  MouseEvent,
  PointerEvent,
  ReactNode,
} from "react";

import { Slot } from "@radix-ui/react-slot";
import { cn } from "cn";

import { HoverCard, HoverCardContent, HoverCardTrigger } from "../hover-card/HoverCard";
import { cardStyles } from "../styles";
import {
  AccentLayer,
  ContentBody,
  contentSurfaceStyle,
  HoverOverlayBody,
  PatternLayer,
  ProjectBody,
  RevealBody,
  TextRevealBody,
  ToolsBody,
} from "./bodies";
import { SpotlightLayer, useFadeIn, useRevealController, useSpotlight } from "./effects";
import { type CardFeatures, cardDomProps, resolveFeatures } from "./features";
import { cardSurfaceClassName } from "./styles";
import type { CardV2Props, ContentOptions, HoverCardOptions } from "./types";

export function Card({ hoverCard, ...surfaceProps }: CardV2Props) {
  if (!hoverCard) return <CardSurface {...surfaceProps} />;
  return <HoverCardFrame options={hoverCard} surfaceProps={surfaceProps} />;
}

function CardSurface({ children, ...props }: CardV2Props) {
  const features = resolveFeatures(props);
  const reveal = useRevealController(features.mode === "reveal", features.reveal?.defaultExpanded);
  const spotlight = useSpotlight(features.spotlight);
  const visible = useFadeIn(Boolean(features.fadeIn), features.fadeInDelay ?? 0);
  const dom = cardDomProps(props);
  const shared = shellProps(features, dom, reveal, spotlight.onPointerMove, visible);

  if (features.asChild) {
    return <Slot {...shared}>{children}</Slot>;
  }

  const Comp = features.article ? "article" : "div";
  return (
    <Comp {...shared}>
      {spotlight.active ? <SpotlightLayer background={spotlight.background} /> : null}
      {features.accent ? (
        <AccentLayer accent={features.accent} duration={features.transitionDuration} />
      ) : null}
      {features.pattern ? <PatternLayer pattern={features.pattern} /> : null}
      {features.mode === "children" ? (
        children
      ) : (
        <div className={contentFrameClass(features.mode)}>
          <CardContents features={features} reveal={reveal}>
            {children}
          </CardContents>
        </div>
      )}
    </Comp>
  );
}

function shellProps(
  features: CardFeatures,
  dom: ComponentProps<"div">,
  reveal: ReturnType<typeof useRevealController>,
  onSpotlightMove: (event: PointerEvent<HTMLElement>) => void,
  visible: boolean,
) {
  const revealActive = features.mode === "reveal";
  return {
    ...dom,
    className: cardSurfaceClassName({
      allowOverflow: features.allowOverflow,
      animated: features.animated,
      appearance: features.appearance,
      className: cn(
        features.pattern && "isolate",
        features.stack && !features.asChild && "px-md",
        features.className,
      ),
      content: features.content,
      float: features.float,
      glow: features.glow,
      hover: features.hover,
      mode: features.mode,
      pulse: features.pulse,
      revealClassName: features.revealClassName,
      spotlight: Boolean(features.spotlight),
      stack: features.stack,
      tilt: features.tilt,
      variant: features.variant,
    }),
    "data-animated": features.animated ? "true" : undefined,
    "data-backdrop": features.backdrop,
    "data-expanded": revealActive ? String(reveal.expanded) : undefined,
    "data-glow": features.glow ? "true" : undefined,
    "data-interaction": features.hover ? "lift" : "static",
    "data-slot": "card",
    "data-surface": features.surface,
    "data-tilt": features.tilt ? "true" : undefined,
    id: features.reveal?.id ?? dom.id,
    onBlurCapture: chain(dom.onBlurCapture, revealActive ? reveal.onBlurCapture : undefined),
    onClick: contentClick(features.content, dom.onClick),
    onFocusCapture: chain(dom.onFocusCapture, revealActive ? reveal.onFocusCapture : undefined),
    onKeyDown: shellKeyDown(
      features.content,
      dom.onKeyDown,
      revealActive ? reveal.onKeyDown : undefined,
    ),
    onPointerEnter: chain(dom.onPointerEnter, revealActive ? reveal.onPointerEnter : undefined),
    onPointerLeave: chain(dom.onPointerLeave, revealActive ? reveal.onPointerLeave : undefined),
    onPointerMove: chain(dom.onPointerMove, onSpotlightMove),
    role: features.content?.onCardClick ? "button" : dom.role,
    style: shellStyle(features, dom.style, visible),
    tabIndex: features.content?.onCardClick ? 0 : dom.tabIndex,
  };
}

function contentFrameClass(mode: CardFeatures["mode"]) {
  if (mode === "overlay" || mode === "content" || mode === "project") return "contents";
  return "relative z-10 w-full";
}

function CardContents({
  children,
  features,
  reveal,
}: {
  children?: ReactNode;
  features: CardFeatures;
  reveal: ReturnType<typeof useRevealController>;
}) {
  if (features.mode === "reveal" && features.reveal) {
    return (
      <RevealBody expanded={reveal.expanded} options={features.reveal} reveal={reveal}>
        {children}
      </RevealBody>
    );
  }
  if (features.mode === "text" && features.textReveal) {
    return <TextRevealBody options={features.textReveal}>{children}</TextRevealBody>;
  }
  if (features.mode === "overlay" && features.overlay)
    return <HoverOverlayBody options={features.overlay} />;
  if (features.mode === "tools" && features.tools) return <ToolsBody options={features.tools} />;
  if (features.mode === "project" && features.project) {
    return <ProjectBody options={features.project}>{children}</ProjectBody>;
  }
  if (features.mode === "content" && features.content) {
    return <ContentBody options={features.content}>{children}</ContentBody>;
  }
  return children;
}

function shellStyle(features: CardFeatures, style: CSSProperties | undefined, visible: boolean) {
  return {
    ...contentSurfaceStyle(features.mode === "content" ? features.content : undefined, style),
    ...(features.fullWidth ? { width: "100%" } : null),
    ...(features.fadeIn
      ? {
          opacity: visible ? 1 : 0,
          transform: visible ? "translateY(0)" : "translateY(8px)",
          transition: "opacity 700ms ease-out, transform 700ms ease-out",
        }
      : null),
  };
}

function contentClick(content: ContentOptions | undefined, user: ComponentProps<"div">["onClick"]) {
  if (!content?.onCardClick) return user;
  const click = content.onCardClick;
  return (event: MouseEvent<HTMLDivElement>) => {
    user?.(event);
    click();
  };
}

function shellKeyDown(
  content: ContentOptions | undefined,
  user: ComponentProps<"div">["onKeyDown"],
  reveal: ((event: KeyboardEvent<HTMLElement>) => void) | undefined,
) {
  if (!content?.onCardClick && !reveal) return user;
  const click = content?.onCardClick;
  return (event: KeyboardEvent<HTMLDivElement>) => {
    user?.(event);
    if (click && (event.key === "Enter" || event.key === " ")) {
      event.preventDefault();
      click();
    }
    reveal?.(event);
  };
}

function chain<Event>(
  user: ((event: Event) => void) | undefined,
  ours: ((event: Event) => void) | undefined,
) {
  if (!user) return ours;
  if (!ours) return user;
  return (event: Event) => {
    user(event);
    ours(event);
  };
}

function HoverCardFrame({
  options,
  surfaceProps,
}: {
  options: HoverCardOptions;
  surfaceProps: Omit<CardV2Props, "hoverCard">;
}) {
  const { content, contentProps, trigger, ...rootProps } = options;
  return (
    <HoverCard {...rootProps}>
      <HoverCardTrigger asChild>
        {trigger ?? <CardSurface {...surfaceProps} tabIndex={surfaceProps.tabIndex ?? 0} />}
      </HoverCardTrigger>
      <HoverCardContent {...contentProps}>
        {trigger ? surfaceProps.children : content}
      </HoverCardContent>
    </HoverCard>
  );
}

function CardHeader({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      className={cn(
        "@container/card-header grid auto-rows-min grid-rows-[auto_auto] items-start gap-xs has-data-[slot=card-action]:grid-cols-[1fr_auto]",
        className,
      )}
      data-slot="card-header"
      {...props}
    />
  );
}

function CardTitle({ className, ...props }: ComponentProps<"div">) {
  return <div className={cn(cardStyles.cardTitle, className)} data-slot="card-title" {...props} />;
}

function CardDescription({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      className={cn(cardStyles.cardDescription, className)}
      data-slot="card-description"
      {...props}
    />
  );
}

function CardAction({ className, ...props }: ComponentProps<"div">) {
  return (
    <div className={cn(cardStyles.cardAction, className)} data-slot="card-action" {...props} />
  );
}

function CardContent({ className, ...props }: ComponentProps<"div">) {
  return <div className={className} data-slot="card-content" {...props} />;
}

function CardFooter({ className, ...props }: ComponentProps<"div">) {
  return <div className={cn("flex items-center", className)} data-slot="card-footer" {...props} />;
}

function CardBody({
  children,
  className,
  title,
}: {
  children?: ReactNode;
  className?: string;
  title?: string;
}) {
  return (
    <div className={cn("p-0 md:p-4", className)}>
      {title ? <h2 className="mb-2 text-xl font-semibold">{title}</h2> : null}
      {children}
    </div>
  );
}

export type { CardV2Props } from "./types";
export { CardAction, CardBody, CardContent, CardDescription, CardFooter, CardHeader, CardTitle };
