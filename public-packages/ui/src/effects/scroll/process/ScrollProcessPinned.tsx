// biome-ignore-all lint/a11y/useSemanticElements: the steps form a named group, not form fields, so fieldset would imply controls.
"use client";

import { type RefObject, useEffect, useRef, useState } from "react";

import {
  domAnimation,
  LazyMotion,
  m,
  useMotionValueEvent,
  useScroll,
  useTransform,
} from "framer-motion";

import { motionDurations, motionEasings } from "../../../motion/tokens";
import { cn } from "../../../styles/cn";
import { Typography } from "../../../typography/typography";
import { OrbitNode, orbitRadius } from "./OrbitNode";
import { orbitRotation, scrollTargetForStep, stepIndexForProgress } from "./scroll-process-math";
import type { ScrollProcessProps, ScrollProcessStep } from "./types";

/** Degrees between neighbouring steps on the orbit. */
const orbitStepAngle = 40;
/** Centre of the orbit, as a fraction of the radius from the navigator's left edge. Negative crops it. */
const orbitCenterX = -0.6 * orbitRadius;
/** How long a programmatic scroll may hold the selection before scroll progress takes over again. */
const programmaticScrollTimeout = 1500;

type PinnedProps = Omit<ScrollProcessProps, "steps"> & { steps: ScrollProcessStep[] };

const defaultStepLabel = (step: number, count: number) => `Step ${step} of ${count}`;

function clampIndex(index: number, count: number) {
  return Math.min(Math.max(index, 0), Math.max(count - 1, 0));
}

export function ScrollProcessPinned({
  steps,
  variant,
  label,
  className,
  step,
  defaultStep,
  onStepChange,
  container,
  getStepLabel = defaultStepLabel,
  ...props
}: PinnedProps) {
  const continuous = variant === "continuous-orbit";
  const contentRef = useRef<HTMLDivElement>(null);
  const count = steps.length;
  const outerRef = useRef<HTMLDivElement>(null);
  const [uncontrolled, setUncontrolled] = useState(() => clampIndex(defaultStep ?? 0, count));
  const active = step === undefined ? uncontrolled : clampIndex(step, count);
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
    const root = container?.current;
    const measure = () => setViewport(root?.clientHeight || window.innerHeight);
    measure();
    window.addEventListener("resize", measure);
    // A scrolling box can change size without the window doing so.
    const observer =
      root && typeof ResizeObserver !== "undefined" ? new ResizeObserver(measure) : null;
    if (root) observer?.observe(root);
    return () => {
      observer?.disconnect();
      window.removeEventListener("resize", measure);
      window.clearTimeout(pendingTimerRef.current);
    };
  }, [container]);

  const { scrollYProgress } = useScroll({
    container: container as RefObject<HTMLElement> | undefined,
    offset: ["start start", "end end"],
    target: outerRef,
    trackContentSize: continuous,
  });
  // Map real section boundaries to the same step centres as the equal-height orbit.
  // Keep the wheel still while reading a long category and turn as the next title enters.
  const progress = useTransform(scrollYProgress, (fraction) => {
    const content = contentRef.current;
    if (!continuous || !content) return fraction;
    const top = fraction * Math.max(0, content.offsetHeight - viewport);
    for (let index = 1; index < count; index++) {
      const next = content.children[index];
      if (!(next instanceof HTMLElement) || next.offsetTop <= top) continue;
      const distance = next.offsetTop - top;
      const turn = Math.max(0, 1 - distance / (viewport * 0.65));
      return (index - 0.5 + turn) / count;
    }
    return (count - 0.5) / count;
  });
  const rotation = useTransform(progress, (progress) =>
    orbitRotation(progress, count, orbitStepAngle),
  );

  const select = (index: number) => {
    if (step === undefined) setUncontrolled(index);
    onStepChange?.(index);
  };

  useMotionValueEvent(progress, "change", (progress) => {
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
    const sectionTop = outer.getBoundingClientRect().top - rootTop + scrolled;
    const section = contentRef.current?.children[target];
    const top =
      section instanceof HTMLElement
        ? sectionTop + section.offsetTop
        : scrollTargetForStep({
            count,
            sectionHeight: outer.offsetHeight,
            sectionTop,
            stepIndex: target,
            viewport: root ? root.clientHeight : window.innerHeight,
          });
    if (root) {
      root.scrollTo({ behavior: "smooth", top });
    } else {
      window.scrollTo({ behavior: "smooth", top });
    }
  };

  function stepContent(item: ScrollProcessStep, index: number) {
    return (
      <>
        <div data-slot="scroll-process-heading">
          <Typography
            as="p"
            className="text-sm font-medium text-muted-foreground"
            variant="inherit"
          >
            {getStepLabel(index + 1, count)}
          </Typography>
          <Typography
            as="h3"
            className="mt-s text-xl font-semibold text-foreground"
            variant="inherit"
          >
            {item.title}
          </Typography>
        </div>
        {item.description ? (
          <div className="mt-s text-base text-muted-foreground">{item.description}</div>
        ) : null}
        {item.media ? <div className="mt-md">{item.media}</div> : null}
      </>
    );
  }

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
          style={continuous ? undefined : { height: count * viewport }}
        >
          <div
            className={cn(
              "grid gap-lg md:grid-cols-[minmax(0,_1fr)_minmax(0,_1.4fr)]",
              !continuous && "sticky top-0 items-center overflow-hidden",
            )}
            data-slot="scroll-process-stage"
            style={continuous ? undefined : { height: viewport }}
          >
            <nav
              aria-label={label}
              className={cn(
                "min-w-0 overflow-clip",
                continuous ? "sticky top-0 self-start" : "relative h-full",
              )}
              style={continuous ? { height: viewport } : undefined}
            >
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
            {continuous ? (
              <div className="relative min-w-0" ref={contentRef}>
                {steps.map((item, index) => (
                  <section
                    data-slot="scroll-process-step"
                    key={item.id}
                    style={{ minHeight: viewport }}
                  >
                    {stepContent(item, index)}
                  </section>
                ))}
              </div>
            ) : (
              <div className="min-w-0 pe-md">
                <m.div
                  animate={{ opacity: 1, y: 0 }}
                  data-slot="scroll-process-content"
                  initial={{ opacity: 0, y: 8 }}
                  key={current?.id}
                  transition={{
                    duration: motionDurations.base / 1000,
                    ease: motionEasings.standard,
                  }}
                >
                  {current && stepContent(current, active)}
                </m.div>
              </div>
            )}
          </div>
        </div>
      </div>
    </LazyMotion>
  );
}
