import type { AgentAvatarAgent } from "@mydevstudio/ui/agent-avatar";

export type AgentNotice = {
  id: string;
  message: string;
  title: string;
  announce?: boolean;
  action?: { href: string; label: string };
};

export type CompanionEvent = AgentNotice & {
  category: string;
  occurredAt: number;
  priority: number;
  expiresAt?: number;
};
export type CompanionFeed = (
  signal: AbortSignal,
  cursor?: string,
) => Promise<{ cursor?: string; scope: string; events: CompanionEvent[] }>;
export type AgentActivity = "idle" | "listening" | "thinking" | "writing" | "happy" | "error";

export type AgentCompanionProps = {
  activity?: AgentActivity;
  agent: AgentAvatarAgent;
  className?: string;
  label: string;
  guide?: AgentGuide;
  notice?: AgentNotice;
  feed?: CompanionFeed;
  scope?: string;
  size?: number;
  zoomControls?: boolean;
  placement?: "floating" | "inline" | "composer";
  /** Side the floating companion rests on until the user moves it. */
  defaultSide?: "left" | "right";
  /** Show feature tips on its own. Off keeps tips for when the visitor opens the companion. */
  autoTips?: boolean;
} & (
  | { href: string; onOpen?: never }
  | { href?: never; onOpen: () => void }
  | { placement: "composer"; href?: never; onOpen?: never }
);

export type AgentFeature = {
  id: string;
  group: string;
  title: string;
  message: string;
  context?: string;
  action?: AgentNotice["action"] | { label: string; onSelect: () => void };
};

export type AgentGuide = {
  id: string;
  title: string;
  features: readonly AgentFeature[];
  suggestions?: readonly AgentFeature[];
  followUps?: readonly AgentFeature[];
  context?: string;
  paused?: boolean;
  progressHref?: string;
  preferLocalCopy?: boolean;
  progressRequest?: typeof fetch;
  observed?: readonly string[];
};
