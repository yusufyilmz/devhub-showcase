"use client";

import { useEffect, useState } from "react";

import { cn } from "cn";
import { ArrowDown, ArrowUp } from "lucide-react";

import { useMotionPreference } from "../../motion/useMotionPreference";
import { Button } from "../button";

type ScrollControlProps = {
  /** Defaults to "Scroll to top" or "Scroll to next section". */
  "aria-label"?: string;
  className?: string;
};

export type ScrollButtonProps = ScrollControlProps &
  (
    | {
        /** Show the fixed next button until the last section reaches the viewport midpoint. */
        sectionIds: readonly string[];
        direction?: "down";
        onClick?: never;
      }
    | {
        sectionIds?: never;
        direction?: "up" | "down";
        onClick: () => void;
      }
  );

function SectionScrollButton({
  sectionIds,
  className,
  "aria-label": label = "Scroll to next section",
}: ScrollControlProps & { sectionIds: readonly string[] }) {
  const [currentId, setCurrentId] = useState(sectionIds[0]);
  const { transitions } = useMotionPreference();

  useEffect(() => {
    const trackSection = () => {
      const midpoint = window.innerHeight / 2;
      for (const id of sectionIds) {
        const rect = document.getElementById(id)?.getBoundingClientRect();
        if (rect && rect.top <= midpoint && rect.bottom >= midpoint) {
          setCurrentId(id);
          break;
        }
      }
    };
    trackSection();
    window.addEventListener("scroll", trackSection, { passive: true });
    window.addEventListener("resize", trackSection);
    return () => {
      window.removeEventListener("scroll", trackSection);
      window.removeEventListener("resize", trackSection);
    };
  }, [sectionIds]);

  const currentIndex = Math.max(0, sectionIds.indexOf(currentId ?? ""));
  const nextId = sectionIds[currentIndex + 1];
  if (!nextId) return null;

  const scrollToNextSection = () => {
    const target = document.getElementById(nextId);
    if (!target) return;
    target.scrollIntoView({ behavior: transitions ? "smooth" : "instant" });
    setCurrentId(nextId);
  };

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-[max(var(--spacing-md),env(safe-area-inset-bottom))] z-50 flex justify-center">
      <Button
        aria-label={label}
        className={cn(
          "pointer-events-auto size-9 rounded-lg border-border/75 bg-card text-card-foreground shadow-sm hover:bg-muted pointer-coarse:size-11 [&_svg]:size-4",
          className,
        )}
        data-slot="scroll-button"
        onClick={scrollToNextSection}
        presentation="icon"
        size="sm"
        variant="outline"
      >
        <ArrowDown aria-hidden="true" />
      </Button>
    </div>
  );
}

export function ScrollButton(props: ScrollButtonProps) {
  if (props.sectionIds) return <SectionScrollButton {...props} />;
  const { direction = "down", onClick, className } = props;
  const Icon = direction === "up" ? ArrowUp : ArrowDown;
  const label =
    props["aria-label"] ?? (direction === "up" ? "Scroll to top" : "Scroll to next section");
  return (
    <Button
      aria-label={label}
      className={cn("size-9 rounded-lg bg-card", className)}
      data-slot="scroll-button"
      onClick={onClick}
      presentation="icon"
      variant="outline"
    >
      <Icon aria-hidden="true" />
    </Button>
  );
}
