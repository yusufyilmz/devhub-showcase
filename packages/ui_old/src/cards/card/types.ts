import type { ComponentProps, ReactElement, ReactNode } from "react";

import type { PortfolioLanguage } from "@shared/types";

import type { HoverCard, HoverCardContent } from "../hover-card/HoverCard";

/** Content modes are exclusive. Reveal wins, then text, overlay, tools, project, and content. */
export type CardMode = "children" | "content" | "overlay" | "project" | "reveal" | "text" | "tools";

export type CardAppearance = "default" | "header" | "muted" | "none" | "subtle";

export type CardVariant =
  | "default"
  | "elevated"
  | "ghost"
  | "glass"
  | "gradient"
  | "outline"
  | "subtle";

export type CardPattern = "dots" | "grid";

export type SpotlightOptions = {
  color?: string;
  radius?: number;
};

export type AccentConfig = {
  colors?: [string, string, string];
  gradient?: string;
  height?: number;
  position?: "bottom" | "left" | "right" | "top";
  size?: number;
};

export type RevealLabels = {
  fullDetails: string;
  hideDetails: string;
  hoverDetails: string;
  keyboardDetails: string;
  showDetails: string;
  tapClose: string;
  tapDetails: string;
};

export type RevealOptions = {
  brief?: string | null;
  defaultExpanded?: boolean;
  className?: string;
  heading: ReactNode;
  id?: string;
  labels?: RevealLabels;
  language?: PortfolioLanguage;
  pinOnDetailsClick?: boolean;
  showToggleLabel?: boolean;
  title: string;
};

export type TextRevealOptions = {
  revealText: string;
  text: string;
};

export type HoverOverlayOptions = {
  description?: string;
  /** Optional alternate artwork for fine-pointer hover. */
  hoverImage?: string;
  image: string;
  title: string;
};

export type ToolsOptions = {
  description?: string;
  title: string;
};

export type ContentAuthor = {
  avatar?: string;
  name: string;
  subtitle?: string;
};

export type ContentOptions = {
  author?: ContentAuthor;
  backgroundColor?: string;
  backgroundImage?: string;
  description?: string;
  layout?: "overlay" | "split" | "stacked";
  metadata?: string;
  onCardClick?: () => void;
  overlay?: "gradient" | "heavy" | "light" | "medium" | "none";
  size?: "lg" | "md" | "sm" | "xl";
  title: string;
  variant?: "default" | "gradient" | "minimal" | "solid";
};

export type ProjectOptions = {
  avatars?: { src?: string; alt?: string; value?: string }[];
  caseStudyHref?: string;
  description?: string;
  images?: readonly { alt: string; src: string }[];
  projectHref?: string;
  title: string;
};

export type HoverCardOptions = Omit<ComponentProps<typeof HoverCard>, "children"> & {
  content?: ReactNode;
  contentProps?: ComponentProps<typeof HoverCardContent>;
  trigger?: ReactElement;
};

type CardDomProps = ComponentProps<"div">;

export type CardV2Props = CardDomProps & {
  allowOverflow?: boolean;
  animated?: boolean;
  appearance?: CardAppearance;
  asChild?: boolean;
  backdrop?: "accent";
  fadeIn?: boolean;
  fadeInDelay?: number;
  float?: boolean;
  fullWidth?: boolean;
  hoverScale?: number;
  hoverTranslateY?: number;
  interaction?: "lift" | "static";
  layout?: "plain" | "stack";
  pulse?: boolean;
  surface?: "portfolio" | "semantic";
  transitionDuration?: number;
  variant?: CardVariant;
  accent?: AccentConfig | boolean;
  withBackdrop?: boolean;
  contentOptions?: ContentOptions;
  withGlow?: boolean;
  withHover?: boolean;
  hoverCard?: HoverCardOptions;
  hoverOverlay?: HoverOverlayOptions;
  pattern?: CardPattern;
  project?: ProjectOptions;
  reveal?: RevealOptions;
  spotlight?: SpotlightOptions | boolean;
  textReveal?: TextRevealOptions;
  withTilt?: boolean;
  tools?: ToolsOptions;
};
