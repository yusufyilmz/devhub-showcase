"use client";

import type { ReactNode } from "react";

import { cn } from "cn";
import { ChevronDown, ChevronUp } from "lucide-react";

import { useDisclosureState } from "../disclosure-item/useDisclosureState";

export type NumberedDisclosureItemProps = {
  /** Position label, such as "01". */
  number: string;
  /** The question that toggles the answer. */
  question: ReactNode;
  /** The answer, shown while the item is open. */
  answer: ReactNode;
  className?: string;
  defaultOpen?: boolean;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
};

/** A question card with a position number, for ordered FAQs and steps. */
export function NumberedDisclosureItem({
  number,
  question,
  answer,
  className,
  defaultOpen = false,
  open: controlledOpen,
  onOpenChange,
}: NumberedDisclosureItemProps) {
  const { id, isOpen, toggle } = useDisclosureState({
    defaultOpen,
    onOpenChange,
    open: controlledOpen,
  });

  return (
    <article
      className={cn(
        "rounded-2xl border border-border bg-card p-(--spacing-xl) text-card-foreground shadow-md transition-colors duration-150 hover:border-primary has-focus-visible:outline-2 has-focus-visible:outline-primary",
        isOpen && "border-primary",
        className,
      )}
      data-state={isOpen ? "open" : "closed"}
    >
      <div className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-x-(--spacing-lg) gap-y-(--spacing-md)">
        <button
          aria-controls={`${id}-panel`}
          aria-expanded={isOpen}
          className="col-span-full grid cursor-pointer grid-cols-subgrid items-center gap-x-(--spacing-lg) text-left outline-none"
          id={`${id}-trigger`}
          onClick={toggle}
          type="button"
        >
          <span className="font-mono text-xs leading-[17px] font-medium text-primary">
            {number}
          </span>
          <span className="min-w-0 text-base leading-6 text-foreground">{question}</span>
          <span
            aria-hidden="true"
            className={cn(
              "flex size-11 items-center justify-center rounded-full transition-colors duration-150",
              isOpen ? "bg-primary text-primary-foreground" : "bg-muted text-foreground",
            )}
          >
            {isOpen ? <ChevronUp className="size-4" /> : <ChevronDown className="size-4" />}
          </span>
        </button>
        {isOpen ? (
          <section
            aria-labelledby={`${id}-trigger`}
            className="motion-expand col-span-2 col-start-2 text-sm leading-5 text-muted-foreground"
            id={`${id}-panel`}
          >
            {answer}
          </section>
        ) : null}
      </div>
    </article>
  );
}
