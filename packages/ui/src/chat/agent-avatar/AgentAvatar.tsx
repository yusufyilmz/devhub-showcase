import type { SVGProps } from "react";

import { cn } from "@shared/theme/cn";

export type AgentAvatarAgent = "studio" | "portfolio" | "fitness" | "neutral";

export type AgentAvatarActivity = "idle" | "listening" | "thinking" | "writing" | "happy" | "error";

export type AgentAvatarProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Use neutral to omit product badges and accessories. */
  agent?: AgentAvatarAgent;
  /** What the assistant is doing. Shapes the eyes and adds a small prop. */
  activity?: AgentAvatarActivity;
};

const eyePaths: Record<AgentAvatarActivity, string> = {
  error: "m31 39 7 3m12 0 7-3",
  happy: "M31 42q4-7 8 0m10 0q4-7 8 0",
  idle: "M31 40q4 5 8 0m10 0q4 5 8 0",
  listening: "M35 37v5m18-5v5",
  thinking: "M30 37h8m12 3h8",
  writing: "M35 37v5m18-5v5",
};

const line = "fill-none stroke-primary";

/**
 * The assistant robot. It is decorative: the name of the assistant must be visible nearby.
 * Colours are mixed from the theme's primary token (light body, dark face, light eyes), as on the live site.
 */
export function AgentAvatar({
  agent = "studio",
  activity = "idle",
  className,
  ...props
}: AgentAvatarProps) {
  return (
    <svg
      aria-hidden="true"
      className={cn(
        "size-full overflow-visible",
        activity === "thinking" || activity === "writing"
          ? "[filter:drop-shadow(var(--shadow-md))]"
          : "[filter:drop-shadow(var(--shadow-sm))]",
        className,
      )}
      data-activity={activity}
      data-agent={agent}
      data-part="body"
      data-slot="agent-avatar"
      viewBox="0 0 88 88"
      {...props}
    >
      {agent === "studio" && (
        <g className={line} strokeWidth={3}>
          <path d="M44 21V12" />
          <circle cx="44" cy="9" r="3" />
        </g>
      )}
      {agent === "portfolio" && (
        <path className={line} d="M13 34V23h11m40 0h11v11M13 51v11h11m40 0h11V51" strokeWidth={3} />
      )}
      {agent === "fitness" && (
        <path className={line} d="M9 41h8m54 0h8M11 35v12m66-12v12" strokeWidth={3} />
      )}
      <rect
        className="fill-[color-mix(in_srgb,var(--primary)_62%,white)] stroke-primary"
        height="22"
        rx="10"
        strokeWidth={2}
        width="36"
        x="26"
        y="55"
      />
      <path className={line} d="m29 60-7 7M36 74v5m16-5v5" strokeLinecap="round" strokeWidth={4} />
      <rect
        className="fill-[color-mix(in_srgb,var(--primary)_62%,white)] stroke-primary"
        height="40"
        rx="17"
        strokeWidth={2}
        width="54"
        x="17"
        y="20"
      />
      <rect
        className="fill-[color-mix(in_srgb,var(--primary)_35%,black)]"
        height="27"
        rx="11"
        width="42"
        x="23"
        y="27"
      />
      <path
        className="fill-none stroke-[color-mix(in_srgb,var(--primary)_28%,white)]"
        d={eyePaths[activity]}
        data-part="eyes"
        strokeLinecap="round"
        strokeWidth={3}
      />
      {activity === "thinking" && (
        <g className="fill-none stroke-primary" data-part="thoughts" strokeWidth={2}>
          <circle cx="66" cy="21" r="2" />
          <circle cx="73" cy="15" r="3" />
          <circle cx="81" cy="8" r="4" />
        </g>
      )}
      {activity === "writing" && (
        <path
          className={line}
          d="m62 58 10 13m-12-13 3-2 11 14-4 2Z"
          data-part="pencil"
          strokeWidth={3}
        />
      )}
      {activity === "happy" && (
        <path className={line} d="M73 22v10m-5-5h10" strokeLinecap="round" strokeWidth={3} />
      )}
      {activity === "error" && (
        <path
          className="fill-none stroke-[color-mix(in_srgb,var(--primary)_28%,white)]"
          d="M38 49q6-5 12 0"
          strokeLinecap="round"
          strokeWidth={3}
        />
      )}
      {agent === "studio" && (
        <path
          className="fill-none stroke-[color-mix(in_srgb,var(--primary)_35%,black)]"
          d="m35 64 4 3-4 3m9 0h8"
          strokeLinecap="round"
          strokeWidth={2}
        />
      )}
      {agent === "portfolio" && (
        <path
          className="fill-none stroke-[color-mix(in_srgb,var(--primary)_35%,black)]"
          d="M38 64h12m-12 5h8"
          strokeLinecap="round"
          strokeWidth={2}
        />
      )}
      {agent === "fitness" && (
        <path
          className="fill-none stroke-[color-mix(in_srgb,var(--primary)_35%,black)]"
          d="M33 67h5l3-4 4 8 3-4h7"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
        />
      )}
      <path className={line} d="m59 60 7 7" data-part="arm" strokeLinecap="round" strokeWidth={4} />
    </svg>
  );
}
