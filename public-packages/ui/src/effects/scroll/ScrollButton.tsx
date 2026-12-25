"use client";

import { useCallback, useState } from "react";

import { ArrowDown, ArrowUp } from "lucide-react";

import { Button } from "../../actions/button";
import { useMotionPreference } from "../../motion/useMotionPreference";
import { cn } from "../../styles/cn";
import { scrollControl } from "./styles";
import { useScrollWatch } from "./useScrollWatch";

type ScrollControlProps = {
  /** Defaults to "Scroll to top" or "Scroll to next section". */
  "aria-label"?: string;
  className?: string;
};

export type ScrollButtonProps = ScrollControlProps &
  (
    | {
        /**
         * Show a floating next button until the last section reaches the middle of the view. Put it
         * after the sections inside a scrolling box to work on that box; otherwise it uses the page.
         */
        sectionIds: readonly string[];
        /** The floating button bounces to invite scrolling. Motion settings can stop it. */
        bounce?: boolean;
        /** On the last section the button turns into back to top instead of leaving. */
        backToTop?: boolean;
        direction?: "down";
        onClick?: never;
      }
    | {
        sectionIds?: never;
        bounce?: never;
        backToTop?: never;
        direction?: "up" | "down";
        onClick: () => void;
      }
  );

function SectionScrollButton({
  sectionIds,
  bounce = true,
  backToTop = false,
  className,
  "aria-label": label = "Scroll to next section",
}: ScrollControlProps & {
  sectionIds: readonly string[];
  bounce?: boolean;
  backToTop?: boolean;
}) {
  const [currentId, setCurrentId] = useState(sectionIds[0]);
  const [{ box, scrolled }, setScroll] = useState<{ box: HTMLElement | null; scrolled: boolean }>({
    box: null,
    scrolled: false,
  });
  const { transitions } = useMotionPreference();

  const trackSection = useCallback(
    (scroller: HTMLElement | null) => {
      setScroll({ box: scroller, scrolled: (scroller?.scrollTop ?? window.scrollY) > 0 });
      const view = scroller?.getBoundingClientRect();
      const midpoint = view ? view.top + view.height / 2 : window.innerHeight / 2;
      // Above the first section there is nothing to match, so it counts as the current one.
      const first = document.getElementById(sectionIds[0] ?? "")?.getBoundingClientRect();
      if (first && first.top > midpoint) {
        setCurrentId(sectionIds[0]);
        return;
      }
      for (const id of sectionIds) {
        const rect = document.getElementById(id)?.getBoundingClientRect();
        if (rect && rect.top <= midpoint && rect.bottom >= midpoint) {
          setCurrentId(id);
          break;
        }
      }
    },
    [sectionIds],
  );
  const ref = useScrollWatch<HTMLDivElement>(trackSection);

  const currentIndex = Math.max(0, sectionIds.indexOf(currentId ?? ""));
  const nextId = sectionIds[currentIndex + 1];
  const up = backToTop && scrolled && !nextId;
  const Icon = up ? ArrowUp : ArrowDown;

  const scroll = () => {
    const behavior = transitions ? "smooth" : "instant";
    if (up) {
      (box ?? window).scrollTo({ behavior, top: 0 });
      return;
    }
    const target = nextId ? document.getElementById(nextId) : null;
    if (!target) return;
    target.scrollIntoView({ behavior });
    setCurrentId(nextId);
  };

  // The wrapper stays mounted so the button can come back on scrolling up.
  return (
    <div
      className={cn(
        "pointer-events-none bottom-0 z-50 flex h-0 items-end justify-center",
        box ? "sticky" : "fixed inset-x-0",
      )}
      ref={ref}
    >
      {nextId || up ? (
        <Button
          aria-label={up ? "Scroll to top" : label}
          className={cn(
            scrollControl,
            "pointer-events-auto mb-[max(var(--spacing-md),env(safe-area-inset-bottom))] size-10 pointer-coarse:size-11 [&_svg]:size-4",
            bounce && transitions && "motion-safe:animate-bounce",
            className,
          )}
          data-slot="scroll-button"
          onClick={scroll}
          presentation="icon"
          size="sm"
          variant="ghost"
        >
          <Icon aria-hidden="true" />
        </Button>
      ) : null}
    </div>
  );
}

/** Advance through ordered sections with a floating button or use a custom up or down action. */
export function ScrollButton(props: ScrollButtonProps) {
  if (props.sectionIds) return <SectionScrollButton {...props} sectionIds={props.sectionIds} />;
  const { direction = "down", onClick, className } = props;
  const Icon = direction === "up" ? ArrowUp : ArrowDown;
  const label =
    props["aria-label"] ?? (direction === "up" ? "Scroll to top" : "Scroll to next section");
  return (
    <Button
      aria-label={label}
      className={cn(scrollControl, "size-9", className)}
      data-slot="scroll-button"
      onClick={onClick}
      presentation="icon"
      variant="ghost"
    >
      <Icon aria-hidden="true" />
    </Button>
  );
}
