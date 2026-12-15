"use client";

import type { ReactNode } from "react";

import { ChevronDown } from "lucide-react";

import { cn } from "@shared/theme/cn";

import { Button } from "../../actions/button";
import { RevealCard } from "../../cards/reveal-card";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "./Collapsible";
import {
  disclosureFrame,
  disclosureIndicator,
  disclosureTitle,
  numberedAnswer,
  numberedQuestion,
} from "./styles";
import { useDisclosureState } from "./useDisclosureState";

export type DisclosureItemPresentation =
  | "plain"
  | "compact"
  | "editorial"
  | "chapter"
  | "standalone"
  | "numbered"
  | "reveal";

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

  if (presentation === "standalone")
    return (
      <Collapsible
        className={className}
        defaultOpen={defaultOpen}
        onOpenChange={onOpenChange}
        open={controlledOpen}
      >
        <CollapsibleTrigger>{title}</CollapsibleTrigger>
        <CollapsibleContent>{children}</CollapsibleContent>
      </Collapsible>
    );
  const numbered = presentation === "numbered" || presentation === "chapter";

  return (
    <div
      className={cn(disclosureFrame(presentation), className)}
      data-presentation={presentation}
      data-state={isOpen ? "open" : "closed"}
    >
      {/* The card's padding and chevron shrink with the card, not the screen. */}
      <div className={cn(numbered && "p-md @sm:p-xl")}>
        <Button
          aria-controls={`${id}-panel`}
          aria-expanded={isOpen}
          className={cn(
            "group flex w-full cursor-pointer items-center text-left outline-none",
            numbered
              ? numberedQuestion
              : "justify-between gap-md py-md text-sm leading-5 font-medium text-foreground",
            disclosureTitle(presentation),
          )}
          id={`${id}-trigger`}
          onClick={toggle}
          type="button"
          unstyled
        >
          {numbered && number ? (
            <span className="shrink-0 font-mono text-xs leading-[17px] font-medium text-primary">
              {number}
            </span>
          ) : null}
          <span className="min-w-0 flex-1 wrap-anywhere">{title}</span>
          <ChevronDown
            aria-hidden="true"
            className={disclosureIndicator}
            data-slot="disclosure-indicator"
          />
        </Button>
        {isOpen ? (
          <section
            aria-labelledby={`${id}-trigger`}
            className={cn(
              "motion-expand text-sm leading-5",
              numbered ? cn(numberedAnswer, "pt-md") : "pb-md text-foreground",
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
