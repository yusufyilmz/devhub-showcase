import type { ComponentProps } from "react";

import type {
  AccentConfig,
  CardMode,
  CardV2Props,
  ContentOptions,
  HoverOverlayOptions,
  ProjectOptions,
  RevealOptions,
  SpotlightOptions,
  TextRevealOptions,
  ToolsOptions,
} from "./types";

const omittedKeys = [
  "allowOverflow",
  "animated",
  "appearance",
  "asChild",
  "backdrop",
  "children",
  "className",
  "fadeIn",
  "fadeInDelay",
  "float",
  "fullWidth",
  "hoverScale",
  "hoverTranslateY",
  "interaction",
  "layout",
  "pulse",
  "style",
  "surface",
  "transitionDuration",
  "variant",
  "withAccent",
  "withBackdrop",
  "withContent",
  "withGlow",
  "withHover",
  "withHoverCard",
  "withHoverOverlay",
  "withPattern",
  "withProject",
  "withReveal",
  "withSpotlight",
  "withTextReveal",
  "withTilt",
  "withTools",
] as const;

export type CardFeatures = {
  accent?: AccentConfig;
  allowOverflow?: boolean;
  animated?: boolean;
  appearance: CardV2Props["appearance"];
  article: boolean;
  asChild: boolean;
  backdrop?: CardV2Props["backdrop"];
  className?: string;
  content?: ContentOptions;
  fadeIn?: boolean;
  fadeInDelay?: number;
  float?: boolean;
  fullWidth?: boolean;
  glow?: boolean;
  hover: boolean;
  hoverCard?: CardV2Props["hoverCard"];
  hoverScale?: number;
  hoverTranslateY?: number;
  layout?: CardV2Props["layout"];
  mode: CardMode;
  overlay?: HoverOverlayOptions;
  pattern?: CardV2Props["pattern"];
  project?: ProjectOptions;
  pulse?: boolean;
  reveal?: RevealOptions;
  revealClassName?: string;
  spotlight?: SpotlightOptions;
  stack: boolean;
  surface: "portfolio" | "semantic";
  textReveal?: TextRevealOptions;
  tilt?: boolean;
  tools?: ToolsOptions;
  transitionDuration: number;
  variant?: CardV2Props["variant"];
};

export function resolveFeatures(props: CardV2Props): CardFeatures {
  const spotlight = resolveSpotlight(props.spotlight);
  const accent = resolveAccent(props.accent);
  const mode = resolveMode(props);
  const layered = Boolean(spotlight || accent || props.pattern);
  return {
    accent,
    allowOverflow: props.allowOverflow,
    animated: props.animated,
    appearance: props.appearance,
    article: mode === "reveal" || mode === "overlay" || mode === "project",
    asChild: Boolean(props.asChild) && mode === "children" && !layered,
    backdrop: props.backdrop ?? (props.withBackdrop ? "accent" : undefined),
    className: props.className,
    content: props.contentOptions,
    fadeIn: props.fadeIn,
    fadeInDelay: props.fadeInDelay,
    float: props.float,
    fullWidth: props.fullWidth,
    glow: props.withGlow,
    hover: resolveHover(
      props.withHover,
      props.interaction,
      mode,
      Boolean(props.contentOptions?.onCardClick),
    ),
    hoverCard: props.hoverCard,
    hoverScale: props.hoverScale,
    hoverTranslateY: props.hoverTranslateY,
    layout: props.layout,
    mode,
    overlay: props.hoverOverlay,
    pattern: props.pattern,
    project: props.project,
    pulse: props.pulse,
    reveal: props.reveal,
    revealClassName: props.reveal?.className,
    spotlight,
    stack: props.layout === "plain" ? false : mode === "children",
    surface: props.surface ?? "semantic",
    textReveal: props.textReveal,
    tilt: props.withTilt,
    tools: props.tools,
    transitionDuration: props.transitionDuration ?? 300,
    variant: props.variant,
  };
}

export function cardDomProps(props: CardV2Props): ComponentProps<"div"> {
  const dom: Record<string, unknown> = { ...props };
  for (const key of omittedKeys) delete dom[key];
  return dom as ComponentProps<"div">;
}

function resolveMode(props: CardV2Props): CardMode {
  if (props.reveal) return "reveal";
  if (props.textReveal) return "text";
  if (props.hoverOverlay) return "overlay";
  if (props.tools) return "tools";
  if (props.project) return "project";
  if (props.contentOptions) return "content";
  return "children";
}

function resolveHover(
  withHover: boolean | undefined,
  interaction: CardV2Props["interaction"],
  mode: CardMode,
  clickable: boolean,
) {
  if (withHover != null) return withHover;
  if (interaction === "static") return false;
  if (interaction === "lift") return true;
  if (clickable) return true;
  return mode === "children" || mode === "reveal";
}

function resolveSpotlight(value: CardV2Props["spotlight"]) {
  if (value === true) return { color: "var(--primary)", radius: 220 };
  if (!value) return undefined;
  return { color: value.color ?? "var(--primary)", radius: value.radius ?? 220 };
}

function resolveAccent(value: CardV2Props["accent"]) {
  if (value === true) return {};
  if (!value) return undefined;
  return value;
}
