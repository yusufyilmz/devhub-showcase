"use client";

import type { ReactNode } from "react";

import { cn } from "cn";
import { ChevronDown, ChevronUp } from "lucide-react";

import { RevealCard } from "../../cards/reveal-card";
import { useDisclosureState } from "./useDisclosureState";

export type DisclosureItemPresentation = "plain" | "numbered" | "reveal";

export type DisclosureItemProps = {
  /** The question or heading that toggles the answer. */
  title: ReactNode;
  /** The answer, shown while the item is open. */
  children: ReactNode;
  /**
   * "plain" is a bare row, "numbered" a framed card with a position number, and "reveal" a
   * RevealCard that also opens on hover and keyboard focus.
   */
  presentation?: DisclosureItemPresentation;
  /** Position label such as "01", shown by the numbered presentation. */
  number?: string;
  className?: string;
  /** Starts open when the state is not controlled. */
  defaultOpen?: boolean;
  /** Controls the open state. Pair it with onOpenChange. */
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
};

/** One expandable question and answer, as a bare row, a numbered card or a reveal card. */
export function DisclosureItem({
  title,
  children,
  presentation = "plain",
  number,
  className,
  defaultOpen = false,
  open: controlledOpen,
  onOpenChange,
}: DisclosureItemProps) {
  const { id, isOpen, toggle } = useDisclosureState({
    defaultOpen,
    onOpenChange,
    open: controlledOpen,
  });

  if (presentation === "reveal") {
    return (
      <RevealCard
        className={className}
        defaultExpanded={defaultOpen}
        details={children}
        expanded={controlledOpen}
        heading={title}
        onExpandedChange={onOpenChange}
      />
    );
  }

  const numbered = presentation === "numbered";

  return (
    <div
      className={cn(
        numbered
          ? "@container rounded-2xl border border-border bg-card text-card-foreground shadow-md transition-colors duration-150 hover:border-primary has-focus-visible:outline-2 has-focus-visible:outline-primary"
          : "rounded-lg has-focus-visible:outline-2 has-focus-visible:outline-primary",
        numbered && isOpen && "border-primary",
        className,
      )}
      data-presentation={presentation}
      data-state={isOpen ? "open" : "closed"}
    >
      {/* The card's padding and chevron shrink with the card, not the screen. */}
      <div className={cn(numbered && "p-(--spacing-md) @sm:p-(--spacing-xl)")}>
        <button
          aria-controls={`${id}-panel`}
          aria-expanded={isOpen}
          className={cn(
            "flex w-full cursor-pointer items-center text-left outline-none",
            numbered
              ? "gap-(--spacing-md) text-base leading-6 text-foreground @sm:gap-(--spacing-lg)"
              : "justify-between gap-(--spacing-md) py-(--spacing-md) text-sm leading-5 font-medium text-foreground",
          )}
          id={`${id}-trigger`}
          onClick={toggle}
          type="button"
        >
          {numbered && number ? (
            <span className="shrink-0 font-mono text-xs leading-[17px] font-medium text-primary">
              {number}
            </span>
          ) : null}
          <span className="min-w-0 flex-1">{title}</span>
          {numbered ? (
            <span
              aria-hidden="true"
              className={cn(
                "flex size-9 shrink-0 items-center justify-center rounded-full transition-colors duration-150 @sm:size-11",
                isOpen ? "bg-primary text-primary-foreground" : "bg-muted text-foreground",
              )}
            >
              {isOpen ? <ChevronUp className="size-4" /> : <ChevronDown className="size-4" />}
            </span>
          ) : (
            <ChevronDown
              aria-hidden="true"
              className={cn(
                "size-4 shrink-0 text-muted-foreground transition-transform duration-150",
                isOpen && "rotate-180",
              )}
            />
          )}
        </button>
        {isOpen ? (
          <section
            aria-labelledby={`${id}-trigger`}
            className={cn(
              "motion-expand text-sm leading-5",
              numbered
                ? "pt-(--spacing-sm) text-muted-foreground @sm:pt-(--spacing-md)"
                : "pb-(--spacing-md) text-foreground",
            )}
            id={`${id}-panel`}
          >
            {children}
          </section>
        ) : null}
      </div>
    </div>
  );
}
