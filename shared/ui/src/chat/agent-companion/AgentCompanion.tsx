"use client";

import "./agent-companion.css";

import type { ComponentProps, CSSProperties, MouseEvent, PointerEvent, ReactNode } from "react";

import { ArrowLeftRight, MoveDiagonal } from "lucide-react";

import { Button } from "../../actions/button";
import { cn } from "../../styles/cn";
import { AgentAvatar, type AgentAvatarActivity, type AgentAvatarAgent } from "../agent-avatar";
import { compactLauncherSize, launcherZoomStep } from "./sizing";
import { useCompanionDock } from "./use-companion-dock";

const controlLabels = {
  moveLeft: "Move companion to the left",
  moveRight: "Move companion to the right",
  zoomIn: "Zoom in",
  zoomOut: "Zoom out",
};

export type AgentCompanionProps = Omit<ComponentProps<"div">, "children"> & {
  agent?: AgentAvatarAgent;
  labels?: Partial<typeof controlLabels>;
  /** Name shown on hover and read by assistive technology. Defaults from `agent`. */
  name?: string;
  /**
   * `floating` sits in a corner of the screen and can be dragged, docked and resized;
   * `inline` sits in the flow; `composer` is a still picture beside a composer.
   */
  placement?: "floating" | "inline" | "composer";
  /** What the assistant is doing. Changes the pose and the animation. */
  activity?: AgentAvatarActivity;
  /** A tip or notification (usually an `AgentNotice`) shown as a speech bubble above the robot. */
  notice?: ReactNode;
  /** Called when the robot is pressed to open the assistant. */
  onOpen?: () => void;
  /** Open a real link, retaining keyboard navigation and drag suppression. */
  href?: string;
  /** Initial size in pixels. Floating Studio and composer launchers start at 60. Saved sizes win. */
  size?: number;
  /** Side a floating companion starts on before the visitor moves it. */
  defaultSide?: "left" | "right";
  /** Show the dock and resize controls under a floating companion. */
  controls?: boolean;
  zoomControls?: boolean;
  unread?: boolean;
  /** Extra controls, such as a feature guide trigger, shown after the dock and resize buttons. */
  extraControls?: ReactNode;
};

const names = {
  fitness: "Fitness assistant",
  neutral: "Assistant",
  portfolio: "Portfolio assistant",
  studio: "Studio assistant",
} as const;

type Dock = ReturnType<typeof useCompanionDock>;

function companionStyle(
  dock: Dock,
  floating: boolean,
  launcherSize: number | undefined,
  style: CSSProperties | undefined,
) {
  const { x, y, size } = dock.current;
  const sizeVar = launcherSize ? { "--agent-launcher-size": `${launcherSize}px` } : {};
  const position = floating
    ? { "--agent-custom-size": size ? `${size}px` : undefined, "--agent-x": x, "--agent-y": y }
    : {};
  return { ...sizeVar, ...position, ...style } as CSSProperties;
}

function Launcher({
  activity,
  agent,
  composer,
  dock,
  href,
  label,
  notice,
  onOpen,
}: {
  activity: AgentAvatarActivity;
  agent: AgentAvatarAgent;
  composer: boolean;
  dock: Dock;
  href?: string;
  label: string;
  notice: boolean;
  onOpen?: () => void;
}) {
  const avatar = <AgentAvatar activity={activity} agent={agent} />;
  if (composer) {
    return (
      <span aria-label={`${label}: ${activity}`} data-slot="agent-companion-launcher" role="img">
        {avatar}
      </span>
    );
  }
  return (
    <Button
      aria-label={href ? label : `Open ${label}`}
      {...(href
        ? { href, variant: "unstyled" as const }
        : { type: "button" as const, unstyled: true })}
      data-slot="agent-companion-launcher"
      draggable={false}
      onClick={(event: MouseEvent<HTMLElement>) => {
        if (!dock.suppressDragClick(event)) onOpen?.();
      }}
      onLostPointerCapture={dock.cancel}
      onPointerCancel={dock.cancel}
      onPointerDown={(event: PointerEvent<HTMLElement>) => dock.start(event)}
      onPointerMove={dock.move}
      onPointerUp={dock.finish}
    >
      {avatar}
      {notice ? (
        <span aria-hidden="true" data-slot="agent-companion-dot" />
      ) : (
        <span aria-hidden="true" data-slot="agent-companion-label">
          {label}
        </span>
      )}
    </Button>
  );
}

function Controls({
  dock,
  extra,
  zoom,
  labels,
}: {
  dock: Dock;
  extra?: ReactNode;
  zoom?: boolean;
  labels?: AgentCompanionProps["labels"];
}) {
  const copy = { ...controlLabels, ...labels };
  const opposite = dock.side === "left" ? "right" : "left";
  return (
    <div data-slot="agent-companion-controls">
      <Button
        aria-label={opposite === "right" ? copy.moveRight : copy.moveLeft}
        data-control="dock"
        data-slot="agent-companion-control"
        onClick={() => dock.dock(opposite)}
        title={opposite === "right" ? copy.moveRight : copy.moveLeft}
        type="button"
        unstyled
      >
        <ArrowLeftRight aria-hidden="true" className="size-[15px]" />
      </Button>
      {zoom ? (
        [-launcherZoomStep, launcherZoomStep].map((delta) => (
          <Button
            aria-label={delta > 0 ? copy.zoomIn : copy.zoomOut}
            data-slot="agent-companion-control"
            key={delta}
            onClick={() => dock.resizeBy(delta)}
            title={delta > 0 ? copy.zoomIn : copy.zoomOut}
            type="button"
            unstyled
          >
            <span aria-hidden="true" className="text-lg">
              {delta > 0 ? "+" : "−"}
            </span>
          </Button>
        ))
      ) : (
        <Button
          aria-label="Resize companion"
          data-control="resize"
          data-slot="agent-companion-control"
          onClick={(event) => {
            if (!dock.suppressDragClick(event)) dock.resizeBy(launcherZoomStep);
          }}
          onKeyDown={(event) => {
            if (event.key !== "ArrowUp" && event.key !== "ArrowDown") return;
            event.preventDefault();
            dock.resizeBy(event.key === "ArrowUp" ? launcherZoomStep : -launcherZoomStep);
          }}
          onLostPointerCapture={dock.cancel}
          onPointerCancel={dock.cancel}
          onPointerDown={(event) => dock.start(event, true)}
          onPointerMove={dock.move}
          onPointerUp={dock.finish}
          title="Drag up to enlarge or down to shrink. Use the Up and Down arrow keys to resize."
          type="button"
          unstyled
        >
          <MoveDiagonal aria-hidden="true" className="size-[15px]" />
        </Button>
      )}
      {extra}
    </div>
  );
}

/**
 * The assistant robot. It floats in a corner (or sits inline), shows tips and notifications as
 * a speech bubble, and opens the conversation when pressed.
 */
export function AgentCompanion({
  agent = "studio",
  name,
  href,
  placement = "floating",
  activity = "idle",
  notice,
  onOpen,
  size,
  defaultSide = "right",
  controls = true,
  labels,
  zoomControls,
  unread,
  extraControls,
  className,
  style,
  ...props
}: AgentCompanionProps) {
  const floating = placement === "floating";
  const compact = placement === "composer" || (floating && agent === "studio");
  const launcherSize = size ?? (compact ? compactLauncherSize : undefined);
  const dock = useCompanionDock(agent, floating, defaultSide, launcherSize);
  if (floating && dock.current.hidden) return null;

  return (
    <div
      className={cn(className)}
      data-activity={activity}
      data-agent={agent}
      data-dragging={dock.moving || undefined}
      data-placement={placement}
      data-side={floating ? dock.side : defaultSide}
      data-slot="agent-companion"
      data-upper={floating && dock.current.y < 0.45 ? "" : undefined}
      data-zoom={zoomControls || undefined}
      ref={dock.container}
      style={companionStyle(dock, floating, launcherSize, style)}
      {...props}
    >
      {notice ? <div data-slot="agent-companion-notice">{notice}</div> : null}
      <Launcher
        activity={activity}
        agent={agent}
        composer={placement === "composer"}
        dock={dock}
        href={href}
        label={name ?? names[agent]}
        notice={Boolean(notice || unread)}
        onOpen={onOpen}
      />
      {floating && controls ? (
        <Controls dock={dock} extra={extraControls} labels={labels} zoom={zoomControls} />
      ) : null}
      {floating && !controls && extraControls ? (
        <div data-slot="agent-companion-controls">{extraControls}</div>
      ) : null}
    </div>
  );
}
