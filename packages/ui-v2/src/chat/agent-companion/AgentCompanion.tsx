"use client";

import type { ComponentProps, ReactNode } from "react";

import { cn } from "cn";

import { Button } from "../../actions/button";
import { AgentAvatar, type AgentAvatarActivity, type AgentAvatarAgent } from "../agent-avatar";

export type AgentCompanionProps = Omit<ComponentProps<"div">, "children"> & {
  agent?: AgentAvatarAgent;
  /** Name shown next to the avatar. Defaults from `agent`. */
  name?: string;
  /** `floating` sits in the corner of the screen; `inline` sits in the flow; `composer` sits beside a composer. */
  placement?: "floating" | "inline" | "composer";
  activity?: AgentAvatarActivity;
  /** Optional AgentNotice shown above the companion. */
  notice?: ReactNode;
  /** Called when the companion is pressed to open the assistant. */
  onOpen?: () => void;
};

const names = {
  fitness: "Fitness assistant",
  portfolio: "Portfolio assistant",
  studio: "Studio assistant",
} as const;

const placements = {
  composer: "flex items-center gap-2",
  floating: "fixed right-4 bottom-4 z-40 flex flex-col items-end gap-2",
  inline: "flex flex-col items-start gap-2",
} as const;

/**
 * The assistant as a small pressable avatar and name. It can carry a notice above it and
 * opens the conversation when pressed.
 */
export function AgentCompanion({
  agent = "studio",
  name,
  placement = "floating",
  activity = "idle",
  notice,
  onOpen,
  className,
  ...props
}: AgentCompanionProps) {
  const label = name ?? names[agent];

  return (
    <div
      className={cn(placements[placement], className)}
      data-agent={agent}
      data-placement={placement}
      data-slot="agent-companion"
      {...props}
    >
      {notice}
      <Button
        aria-label={`Open ${label}`}
        className="h-auto gap-2 rounded-full bg-card py-1 pr-3 pl-1 shadow-xs"
        onClick={onOpen}
        size="sm"
        type="button"
        variant="outline"
      >
        <AgentAvatar activity={activity} agent={agent} className="size-8" />
        <span className="text-sm font-medium text-foreground">{label}</span>
      </Button>
    </div>
  );
}
