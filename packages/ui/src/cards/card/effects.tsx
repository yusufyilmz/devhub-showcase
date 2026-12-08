"use client";

import {
  type FocusEvent,
  type KeyboardEvent,
  type MouseEvent,
  type PointerEvent,
  useEffect,
  useId,
  useRef,
  useState,
} from "react";

import { motion, useMotionTemplate, useMotionValue } from "framer-motion";

import type { SpotlightOptions } from "./types";

export function useSpotlight(options: SpotlightOptions | undefined) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const radius = options?.radius ?? 220;
  const color = options?.color ?? "var(--primary)";
  const background = useMotionTemplate`radial-gradient(${radius}px circle at ${x}px ${y}px, ${color}, transparent 75%)`;

  const onPointerMove = (event: PointerEvent<HTMLElement>) => {
    moveSpotlight(options, event, x, y);
  };

  return { active: options != null, background, onPointerMove };
}

function moveSpotlight(
  options: SpotlightOptions | undefined,
  event: PointerEvent<HTMLElement>,
  x: ReturnType<typeof useMotionValue<number>>,
  y: ReturnType<typeof useMotionValue<number>>,
) {
  if (!options || event.defaultPrevented || event.pointerType === "touch") return;
  const bounds = event.currentTarget.getBoundingClientRect();
  x.set(event.clientX - bounds.left);
  y.set(event.clientY - bounds.top);
}

export function SpotlightLayer({
  background,
}: {
  background: ReturnType<typeof useMotionTemplate>;
}) {
  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -z-10 opacity-0 motion-safe:transition-opacity motion-safe:[@media(pointer:fine)]:group-hover/spotlight:opacity-15"
      data-card-spotlight=""
      style={{ background }}
    />
  );
}

export function useFadeIn(enabled: boolean, delay: number) {
  const [visible, setVisible] = useState(() => !enabled || prefersReducedMotion());
  useEffect(() => {
    if (!enabled || prefersReducedMotion()) return;
    let timer = 0;
    const frame = requestAnimationFrame(() => {
      timer = window.setTimeout(() => setVisible(true), delay);
    });
    return () => {
      cancelAnimationFrame(frame);
      window.clearTimeout(timer);
    };
  }, [delay, enabled]);
  return enabled ? visible : true;
}

function prefersReducedMotion() {
  return (
    typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

type RevealRefs = {
  pinned: { current: boolean };
  pointerIntent: { current: boolean | null };
};

export function useRevealController(active: boolean, defaultExpanded = false) {
  const [expanded, setExpanded] = useState(defaultExpanded);
  const pinned = useRef(defaultExpanded);
  const pointerIntent = useRef<boolean | null>(null);
  const detailsId = useId();
  const refs: RevealRefs = { pinned, pointerIntent };

  return {
    detailsId,
    expanded,
    onBlurCapture: (event: FocusEvent<HTMLElement>) => blurReveal(active, event, refs, setExpanded),
    onDetailsClickCapture: (event: MouseEvent<HTMLElement>) => pinRevealTarget(event, refs),
    onFocusCapture: () => focusReveal(active, refs, setExpanded),
    onKeyDown: (event: KeyboardEvent<HTMLElement>) =>
      escapeReveal(active, event, refs, setExpanded),
    onPointerEnter: (event: PointerEvent<HTMLElement>) => enterReveal(active, event, setExpanded),
    onPointerLeave: (event: PointerEvent<HTMLElement>) =>
      leaveReveal(active, event, refs, setExpanded),
    onToggleClick: () => toggleReveal(refs, setExpanded),
    onTogglePointerCancel: () => {
      pointerIntent.current = null;
    },
    onTogglePointerDown: () => {
      pointerIntent.current = !pinned.current;
    },
  };
}

function blurReveal(
  active: boolean,
  event: FocusEvent<HTMLElement>,
  refs: RevealRefs,
  setExpanded: (value: boolean) => void,
) {
  if (!active || refs.pinned.current) return;
  const next = event.relatedTarget;
  if (next instanceof Node && event.currentTarget.contains(next)) return;
  setExpanded(false);
}

function focusReveal(active: boolean, refs: RevealRefs, setExpanded: (value: boolean) => void) {
  if (active && refs.pointerIntent.current === null) setExpanded(true);
}

function escapeReveal(
  active: boolean,
  event: KeyboardEvent<HTMLElement>,
  refs: RevealRefs,
  setExpanded: (value: boolean) => void,
) {
  if (!active || event.key !== "Escape") return;
  refs.pinned.current = false;
  event.currentTarget.querySelector<HTMLButtonElement>(".reveal-toggle")?.focus();
  setExpanded(false);
}

function enterReveal(
  active: boolean,
  event: PointerEvent<HTMLElement>,
  setExpanded: (value: boolean) => void,
) {
  if (!active || event.pointerType !== "mouse" || !hoverCapable()) return;
  setExpanded(true);
}

function leaveReveal(
  active: boolean,
  event: PointerEvent<HTMLElement>,
  refs: RevealRefs,
  setExpanded: (value: boolean) => void,
) {
  if (!active || refs.pinned.current) return;
  if (!event.currentTarget.contains(document.activeElement)) setExpanded(false);
}

function toggleReveal(refs: RevealRefs, setExpanded: (value: boolean) => void) {
  const next = refs.pointerIntent.current ?? !refs.pinned.current;
  refs.pointerIntent.current = null;
  refs.pinned.current = next;
  setExpanded(next);
}

function pinRevealTarget(event: MouseEvent<HTMLElement>, refs: RevealRefs) {
  if (!(event.target instanceof Element)) return;
  if (event.target.closest("button, a, input, select, textarea")) refs.pinned.current = true;
}

function hoverCapable() {
  return typeof window.matchMedia !== "function" || window.matchMedia("(hover: hover)").matches;
}
