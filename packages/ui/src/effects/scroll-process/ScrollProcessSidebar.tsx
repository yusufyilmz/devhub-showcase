"use client";

import { useId, useLayoutEffect, useRef, useState } from "react";

import { cn } from "cn";

import { Button } from "../../actions/button";
import { useMotionPreference } from "../../motion/useMotionPreference";
import type { ScrollProcessProps } from "./types";

/** Variable-height steps use their real positions, so opening an accordion never clips the step. */
export function ScrollProcessSidebar({
  steps,
  label,
  step,
  defaultStep = 0,
  onStepChange,
  container: _container,
  getStepLabel,
  className,
  ...props
}: ScrollProcessProps) {
  const id = useId();
  const panel = useRef<HTMLElement>(null);
  const { transitions } = useMotionPreference();
  const [selected, setSelected] = useState(defaultStep);
  const current = Math.max(0, Math.min(step ?? selected, steps.length - 1));
  const target = useRef<number | null>(null);

  const initial = useRef(defaultStep);
  useLayoutEffect(() => {
    const root = panel.current;
    const section =
      root?.children[Math.max(0, Math.min(step ?? initial.current, steps.length - 1))];
    if (root && section instanceof HTMLElement && target.current === null) {
      root.scrollTop = section.offsetTop;
    }
  }, [step, steps.length]);

  function select(index: number) {
    if (index === current) return;
    if (step === undefined) setSelected(index);
    onStepChange?.(index);
  }

  function goTo(index: number) {
    const root = panel.current;
    const section = root?.children[index];
    if (!root || !(section instanceof HTMLElement)) return;
    target.current = index;
    select(index);
    root.scrollTo({ behavior: transitions ? "smooth" : "instant", top: section.offsetTop });
  }

  function followScroll() {
    const root = panel.current;
    if (!root) return;
    let index = 0;
    for (const section of root.children) {
      if (!(section instanceof HTMLElement) || section.offsetTop > root.scrollTop + 1) break;
      index = Number(section.dataset.index);
    }
    if (target.current !== null && index !== target.current) return;
    target.current = null;
    select(index);
  }

  function release() {
    target.current = null;
  }

  return (
    <div
      {...props}
      className={cn("@container/process min-w-0", className)}
      data-slot="scroll-process"
      data-variant="sidebar"
    >
      <div className="grid h-[clamp(20rem,60dvh,39rem)] grid-cols-[5rem_minmax(0,1fr)] gap-s @min-[23rem]/process:grid-cols-[8rem_minmax(0,1fr)] @min-[23rem]/process:gap-md">
        <nav
          aria-label={label}
          className="relative min-h-0 overflow-y-auto border-e border-border pe-s"
        >
          <div className="relative grid gap-xs py-xs">
            <div
              aria-hidden="true"
              className="absolute inset-y-6 start-4 hidden w-px bg-border @min-[23rem]/process:block"
            >
              <div
                className="h-full origin-top bg-primary"
                style={{
                  transform: `scaleY(${current / Math.max(steps.length - 1, 1)})`,
                  transition: transitions
                    ? "transform var(--transition-base) var(--ease-in-out)"
                    : undefined,
                }}
              />
            </div>
            {steps.map(({ title, icon, id: key }, index) => (
              <Button
                aria-controls={`${id}-${index}`}
                aria-current={current === index ? "step" : undefined}
                className="relative flex min-h-10 w-full cursor-pointer items-center gap-s rounded-lg text-start text-xs font-medium text-muted-foreground hover:bg-muted hover:text-foreground aria-[current=step]:bg-primary/10 aria-[current=step]:text-primary @min-[23rem]/process:text-sm"
                key={key}
                onClick={() => goTo(index)}
                type="button"
                variant="unstyled"
              >
                <span
                  aria-hidden="true"
                  className={cn(
                    "hidden size-8 shrink-0 place-items-center rounded-full border border-border bg-card @min-[23rem]/process:grid",
                    current === index &&
                      "border-primary bg-primary text-primary-foreground shadow-sm",
                  )}
                >
                  {icon ?? index + 1}
                </span>
                <span className="min-w-0 grow px-1 py-s wrap-anywhere">{title}</span>
              </Button>
            ))}
          </div>
        </nav>
        <section
          aria-label={label}
          className="relative min-w-0 overflow-y-auto overscroll-contain pe-s"
          onKeyDown={release}
          onPointerDown={release}
          onScroll={followScroll}
          onScrollEnd={release}
          onWheel={release}
          ref={panel}
          // biome-ignore lint/a11y/noNoninteractiveTabindex: keyboard users can scroll this panel independently.
          tabIndex={0}
        >
          {steps.map((item, index) => (
            <section
              className="grid min-w-0 content-start gap-sm px-xs pt-xs pb-lg last:min-h-full"
              data-index={index}
              data-slot="scroll-process-step"
              id={`${id}-${index}`}
              key={item.id}
            >
              <h3 className="flex items-center justify-between gap-xs text-base font-semibold text-foreground">
                {item.title}
                {getStepLabel && (
                  <span className="text-xs font-normal text-muted-foreground">
                    {getStepLabel(index + 1, steps.length)}
                  </span>
                )}
              </h3>
              {item.description}
              {item.media}
            </section>
          ))}
        </section>
      </div>
    </div>
  );
}
