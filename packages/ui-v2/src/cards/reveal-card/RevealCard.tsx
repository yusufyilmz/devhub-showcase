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
import { Minus, Plus } from "lucide-react";

import { Button } from "../../actions/button";
import { Card } from "../card";

export type RevealCardMode = "quiet" | "rich" | "standard";

export type RevealCardProps = {
  /** Figma `Heading`. */
  heading: ReactNode;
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
  className?: string;
};

/**
 * A card whose details reveal on hover (mouse only), keyboard focus, or the disclosure button.
 * A click pins the state. Escape collapses and returns focus to the button. Touch uses the button.
 */
export function RevealCard({
  brief,
  className,
  defaultExpanded = false,
  details,
  expanded,
  heading,
  media,
  mode = "standard",
  onExpandedChange,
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

  return (
    <Card
      className={cn(
        "w-full gap-2.5 rounded-xl p-4",
        mode !== "quiet" && "border-border",
        open && mode !== "quiet" && "border-primary",
        className,
      )}
      data-mode={mode}
      data-slot="reveal-card"
      data-state={open ? "expanded" : "compact"}
      interaction={mode === "quiet" ? "static" : "lift"}
      layout="stack"
      onBlurCapture={onBlurCapture}
      onFocusCapture={onFocusCapture}
      onKeyDown={onKeyDown}
      onPointerDownCapture={onPointerDownCapture}
      onPointerEnter={onPointerEnter}
      onPointerLeave={onPointerLeave}
      type={mode === "quiet" ? "ghost" : "default"}
    >
      {showMedia ? (
        <div className="min-w-0 overflow-hidden rounded-lg" data-slot="reveal-card-media">
          {media}
        </div>
      ) : null}
      <h3 className="text-base font-semibold leading-tight text-foreground">{heading}</h3>
      {brief ? <p className="text-sm leading-5 text-muted-foreground">{brief}</p> : null}
      <Button
        aria-controls={detailsId}
        aria-expanded={open}
        className="self-start text-muted-foreground"
        data-reveal-toggle=""
        onClick={onToggle}
        size="sm"
        variant="ghost"
      >
        {open ? <Minus aria-hidden="true" /> : <Plus aria-hidden="true" />}
        {open ? "Hide details" : "Show details"}
      </Button>
      <div
        className={cn("text-sm leading-5 text-foreground", open && "motion-expand")}
        data-slot="reveal-card-details"
        hidden={!open}
        id={detailsId}
      >
        {details}
      </div>
    </Card>
  );
}
