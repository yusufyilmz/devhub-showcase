// biome-ignore-all lint/a11y/useSemanticElements: the steps form a named group, not form fields, so fieldset would imply controls.
"use client";

import { type RefObject, useEffect, useRef, useState } from "react";

import { cn } from "cn";
import {
  domAnimation,
  LazyMotion,
  type MotionValue,
  m,
  useMotionValueEvent,
  useScroll,
  useTransform,
} from "framer-motion";

import { motionDurations, motionEasings } from "../../motion/tokens";
import { orbitRotation, scrollTargetForStep, stepIndexForProgress } from "./scroll-process-math";
import type { ScrollProcessProps, ScrollProcessStep } from "./types";

/** Degrees between neighbouring steps on the orbit. */
const orbitStepAngle = 40;
/** Orbit radius in pixels. */
const orbitRadius = 180;
/** Centre of the orbit, as a fraction of the radius from the navigator's left edge. Negative crops it. */
const orbitCenterX = -0.6 * orbitRadius;
/** How long a programmatic scroll may hold the selection before scroll progress takes over again. */
const programmaticScrollTimeout = 1500;

type PinnedProps = Omit<ScrollProcessProps, "steps"> & { steps: ScrollProcessStep[] };

function clampIndex(index: number, count: number) {
  return Math.min(Math.max(index, 0), Math.max(count - 1, 0));
}

export function ScrollProcessPinned({
  steps,
  label,
  className,
  step,
  defaultStep,
  onStepChange,
  container,
  formatCounter = (current, total) => `Step ${current} of ${total}`,
  ...props
}: PinnedProps) {
  const count = steps.length;
  const outerRef = useRef<HTMLDivElement>(null);
  const [uncontrolled, setUncontrolled] = useState(() => clampIndex(defaultStep ?? 0, count));
  // Clamped on read, so removing steps never leaves the selection past the end.
  const active = clampIndex(step ?? uncontrolled, count);
  const [viewport, setViewport] = useState(() =>
    typeof window === "undefined" ? 0 : window.innerHeight,
  );

  const activeRef = useRef(active);
  const pendingRef = useRef<number | null>(null);
  const pendingTimerRef = useRef<number | undefined>(undefined);

  useEffect(() => {
    activeRef.current = active;
  }, [active]);

  useEffect(() => {
    const measure = () => {
      setViewport(container?.current?.clientHeight || window.innerHeight);
    };
    measure();
    window.addEventListener("resize", measure);
    return () => {
      window.removeEventListener("resize", measure);
      window.clearTimeout(pendingTimerRef.current);
    };
  }, [container]);

  const { scrollYProgress } = useScroll({
    container: container as RefObject<HTMLElement> | undefined,
    offset: ["start start", "end end"],
    target: outerRef,
  });
  const rotation = useTransform(scrollYProgress, (progress) =>
    orbitRotation(progress, count, orbitStepAngle),
  );

  const select = (index: number) => {
    if (step === undefined) setUncontrolled(index);
    onStepChange?.(index);
  };

  useMotionValueEvent(scrollYProgress, "change", (progress) => {
    const next = stepIndexForProgress(progress, count);
    if (pendingRef.current !== null) {
      // A press is scrolling towards its step; ignore the steps it passes on the way.
      if (next !== pendingRef.current) return;
      pendingRef.current = null;
      window.clearTimeout(pendingTimerRef.current);
    }
    if (next !== activeRef.current) select(next);
  });

  const goTo = (index: number) => {
    const target = clampIndex(index, count);
    select(target);
    const outer = outerRef.current;
    if (!outer) return;

    pendingRef.current = target;
    window.clearTimeout(pendingTimerRef.current);
    pendingTimerRef.current = window.setTimeout(() => {
      pendingRef.current = null;
    }, programmaticScrollTimeout);

    const root = container?.current ?? null;
    const rootTop = root ? root.getBoundingClientRect().top : 0;
    const scrolled = root ? root.scrollTop : window.scrollY;
    const top = scrollTargetForStep({
      count,
      sectionHeight: outer.offsetHeight,
      sectionTop: outer.getBoundingClientRect().top - rootTop + scrolled,
      stepIndex: target,
      viewport: root ? root.clientHeight : window.innerHeight,
    });
    if (root) {
      root.scrollTo({ behavior: "smooth", top });
    } else {
      window.scrollTo({ behavior: "smooth", top });
    }
  };

  const current = steps[active];
  const wheelSize = orbitRadius * 2;

  return (
    <LazyMotion features={domAnimation}>
      <div
        aria-label={label}
        className={cn("relative min-w-0", className)}
        data-mode="pinned"
        data-slot="scroll-process"
        role="group"
        {...props}
      >
        <div
          className="relative"
          data-slot="scroll-process-track"
          ref={outerRef}
          style={{ height: count * viewport }}
        >
          <div
            className="sticky top-0 grid grid-rows-[minmax(0,_1fr)] items-center gap-lg overflow-hidden md:grid-cols-[minmax(0,_1fr)_minmax(0,_1.4fr)]"
            data-slot="scroll-process-stage"
            style={{ height: viewport }}
          >
            <nav aria-label={label} className="relative h-full min-w-0 overflow-hidden">
              <m.div
                className="absolute"
                data-slot="scroll-process-orbit"
                style={{
                  height: wheelSize,
                  left: orbitCenterX - orbitRadius,
                  rotate: rotation,
                  top: viewport / 2 - orbitRadius,
                  width: wheelSize,
                }}
              >
                {steps.map((item, index) => (
                  <OrbitNode
                    active={index === active}
                    angle={index * orbitStepAngle}
                    key={item.id}
                    onSelect={() => goTo(index)}
                    rotation={rotation}
                    title={item.title}
                  />
                ))}
              </m.div>
            </nav>
            {/* Scrolls on its own when a step is taller than the stage, so nothing is clipped. */}
            <div
              className="max-h-full min-h-0 min-w-0 overflow-y-auto pe-md"
              data-slot="scroll-process-panel"
              key={current?.id}
              // biome-ignore lint/a11y/noNoninteractiveTabindex: keyboard users need focus to scroll a tall step.
              tabIndex={0}
            >
              <m.div
                animate={{ opacity: 1, y: 0 }}
                initial={{ opacity: 0, y: 8 }}
                transition={{
                  duration: motionDurations.base / 1000,
                  ease: motionEasings.standard,
                }}
              >
                <p className="text-sm font-medium text-muted-foreground">
                  {formatCounter(active + 1, count)}
                </p>
                <h3 className="mt-s text-xl font-semibold text-foreground">{current?.title}</h3>
                {current?.description ? (
                  <div className="mt-s text-base text-muted-foreground">{current.description}</div>
                ) : null}
                {current?.media ? <div className="mt-md">{current.media}</div> : null}
              </m.div>
            </div>
          </div>
        </div>
      </div>
    </LazyMotion>
  );
}

function OrbitNode({
  active,
  angle,
  onSelect,
  rotation,
  title,
}: {
  active: boolean;
  angle: number;
  onSelect: () => void;
  rotation: MotionValue<number>;
  title: string;
}) {
  // Counter-rotate by the node's place and the wheel's turn so the label stays upright.
  const upright = useTransform(rotation, (value) => -(angle + value));
  return (
    <div
      className="pointer-events-none absolute top-1/2 left-1/2 size-0"
      style={{ transform: `rotate(${angle}deg) translateX(${orbitRadius}px)` }}
    >
      <m.button
        aria-current={active ? "step" : undefined}
        className={cn(
          "group pointer-events-auto absolute -top-5 -left-5 flex h-10 cursor-pointer items-center gap-s rounded-full pe-md outline-none focus-visible:outline-2 focus-visible:outline-ring",
        )}
        onClick={onSelect}
        style={{ originX: "1.25rem", originY: "50%", rotate: upright }}
        type="button"
      >
        <span
          aria-hidden="true"
          className={cn(
            "grid size-10 shrink-0 place-items-center rounded-full border",
            active ? "border-primary bg-primary" : "border-border bg-card",
          )}
        >
          <span
            className={cn(
              "size-2 rounded-full",
              active ? "bg-primary-foreground" : "bg-muted-foreground",
            )}
          />
        </span>
        <span
          className={cn(
            "max-w-56 truncate text-sm",
            // Only the active label shows by default; others stay available to assistive tech and
            // appear on hover or keyboard focus, so clipped labels at the orbit edge never show half-words.
            active
              ? "not-sr-only font-semibold text-foreground"
              : "sr-only text-muted-foreground group-hover:not-sr-only group-focus-visible:not-sr-only",
          )}
        >
          {title}
        </span>
      </m.button>
    </div>
  );
}
