"use client";

import {
  type FocusEvent,
  type KeyboardEvent,
  type PointerEvent,
  type ReactNode,
  useId,
  useRef,
  useState,
} from "react";

import { cn } from "cn";
import { ArrowUpRight } from "lucide-react";

import { IconButton } from "../../actions/icon-button";
import { Card } from "../card";

/** Rows fold open and shut over the same curve as the v1 card. */
const foldClass =
  "grid transition-[grid-template-rows,opacity,visibility] ease-[cubic-bezier(0.22,1,0.36,1)] [transition-duration:calc(580ms*var(--motion-scale,1))]";

export type RevealCardMode = "quiet" | "rich" | "standard";

export type RevealCardProps = {
  /** Figma `Heading`. */
  heading: ReactNode;
  /** Line under the heading, such as a role. */
  subtitle?: ReactNode;
  /** Figma `Brief`, always visible. */
  brief?: ReactNode;
  /** Figma `Details`, shown when expanded. */
  details: ReactNode;
  /** Figma `Preview media`, shown in `rich` mode only. */
  media?: ReactNode;
  /** Figma `Mode`: standard surface, rich with media, or quiet without a surface. */
  mode?: RevealCardMode;
  /** Initial state when uncontrolled. Figma `State` expanded is `true`. */
  defaultExpanded?: boolean;
  /** Controlled expanded state. */
  expanded?: boolean;
  onExpandedChange?: (expanded: boolean) => void;
  /** Tinted wash from the top corner, as on the studio feature cards. */
  backdrop?: "accent" | "none";
  /** Circle an accent arc round the border. On by default outside `quiet`. */
  shimmer?: boolean;
  className?: string;
};

/**
 * A card whose details reveal on hover (mouse only), keyboard focus, or the disclosure button.
 * A click pins the state. Escape collapses and returns focus to the button. Touch uses the button.
 */
export function RevealCard({
  backdrop = "none",
  brief,
  className,
  defaultExpanded = false,
  details,
  expanded,
  heading,
  media,
  mode = "standard",
  onExpandedChange,
  shimmer = true,
  subtitle,
}: RevealCardProps) {
  const detailsId = useId();
  const isControlled = expanded !== undefined;
  const [innerOpen, setInnerOpen] = useState(defaultExpanded);
  const open = isControlled ? expanded : innerOpen;
  const pinned = useRef(defaultExpanded);
  const pointerIntent = useRef(false);

  const setOpen = (next: boolean) => {
    if (!isControlled) setInnerOpen(next);
    onExpandedChange?.(next);
  };

  const onToggle = () => {
    const next = !open;
    pinned.current = next;
    pointerIntent.current = false;
    setOpen(next);
  };

  const onPointerDownCapture = () => {
    pointerIntent.current = true;
  };

  const onPointerEnter = (event: PointerEvent<HTMLElement>) => {
    if (event.pointerType === "mouse" && !pinned.current) setOpen(true);
  };

  const onPointerLeave = (event: PointerEvent<HTMLElement>) => {
    if (event.pointerType === "mouse" && !pinned.current) setOpen(false);
  };

  const onFocusCapture = () => {
    if (!pointerIntent.current) setOpen(true);
  };

  const onBlurCapture = (event: FocusEvent<HTMLElement>) => {
    const next = event.relatedTarget;
    if (pinned.current) return;
    if (next instanceof Node && event.currentTarget.contains(next)) return;
    setOpen(false);
  };

  const onKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    if (event.key !== "Escape" || !open) return;
    pinned.current = false;
    // Focusing the toggle must not re-open the card through the focus handler.
    pointerIntent.current = true;
    setOpen(false);
    event.currentTarget.querySelector<HTMLButtonElement>("[data-reveal-toggle]")?.focus();
    pointerIntent.current = false;
  };

  const showMedia = mode === "rich" && media != null;
  const surfaced = mode !== "quiet";

  return (
    <Card
      backdrop={backdrop}
      className={cn(
        "w-full rounded-xl p-5",
        open && surfaced && "border-primary/60 before:[animation-play-state:paused]",
        className,
      )}
      data-mode={mode}
      data-slot="reveal-card"
      data-state={open ? "expanded" : "compact"}
      interaction={surfaced ? "lift" : "static"}
      layout="stack"
      onBlurCapture={onBlurCapture}
      onFocusCapture={onFocusCapture}
      onKeyDown={onKeyDown}
      onPointerDownCapture={onPointerDownCapture}
      onPointerEnter={onPointerEnter}
      onPointerLeave={onPointerLeave}
      shimmer={shimmer && surfaced}
      type={surfaced ? "default" : "ghost"}
    >
      <div className="flex min-w-0 flex-col wrap-anywhere">
        {showMedia ? (
          <div
            className="mb-4 min-w-0 overflow-hidden rounded-lg [&_img]:aspect-video [&_img]:w-full [&_img]:object-cover"
            data-slot="reveal-card-media"
          >
            {media}
          </div>
        ) : null}
        <h3 className="text-xl font-semibold leading-tight tracking-tight text-foreground">
          {heading}
        </h3>
        {subtitle ? <p className="mt-1 text-sm text-muted-foreground">{subtitle}</p> : null}
        {brief ? (
          <div
            aria-hidden={open}
            className={cn(foldClass, open ? "grid-rows-[0fr] opacity-0" : "grid-rows-[1fr]")}
            data-slot="reveal-card-brief"
          >
            <div className="min-h-0 overflow-hidden">
              <p className="line-clamp-2 pt-3 text-sm leading-relaxed text-muted-foreground">
                {brief}
              </p>
            </div>
          </div>
        ) : null}
        <IconButton
          aria-controls={detailsId}
          aria-expanded={open}
          aria-label={open ? "Hide details" : "Show details"}
          className="mt-4 self-end text-foreground"
          data-reveal-toggle=""
          onClick={onToggle}
          size="lg"
          variant="ghost"
        >
          <ArrowUpRight
            aria-hidden="true"
            className={cn(
              "transition-transform [transition-duration:calc(300ms*var(--motion-scale,1))]",
              open && "rotate-90",
            )}
          />
        </IconButton>
        <div
          aria-hidden={!open}
          className={cn(
            foldClass,
            open ? "visible grid-rows-[1fr]" : "invisible grid-rows-[0fr] opacity-0",
          )}
          data-slot="reveal-card-details"
          id={detailsId}
          inert={!open}
        >
          <div className="min-h-0 overflow-hidden">
            <div className="pt-3 text-sm leading-relaxed text-foreground">{details}</div>
          </div>
        </div>
      </div>
    </Card>
  );
}
