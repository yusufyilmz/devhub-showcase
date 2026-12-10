"use client";

import type { ReactNode } from "react";

import { cn } from "cn";
import { ChevronDown } from "lucide-react";

import { useDisclosureState } from "./useDisclosureState";

export type DisclosureItemProps = {
  /** The question or heading that toggles the answer. */
  title: ReactNode;
  /** The answer, shown while the item is open. */
  children: ReactNode;
  className?: string;
  /** Starts open when the state is not controlled. */
  defaultOpen?: boolean;
  /** Controls the open state. Pair it with onOpenChange. */
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
};

/** A single expandable question and answer, without a card frame. */
export function DisclosureItem({
  title,
  children,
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

  return (
    <div
      className={cn(
        "rounded-lg has-focus-visible:outline-2 has-focus-visible:outline-primary",
        className,
      )}
      data-state={isOpen ? "open" : "closed"}
    >
      <button
        aria-controls={`${id}-panel`}
        aria-expanded={isOpen}
        className="flex w-full cursor-pointer items-center justify-between gap-(--spacing-md) py-(--spacing-md) text-left text-sm leading-5 font-medium text-foreground outline-none"
        id={`${id}-trigger`}
        onClick={toggle}
        type="button"
      >
        <span className="min-w-0">{title}</span>
        <ChevronDown
          aria-hidden="true"
          className={cn(
            "size-4 shrink-0 text-muted-foreground transition-transform duration-150",
            isOpen && "rotate-180",
          )}
        />
      </button>
      {isOpen ? (
        <section
          aria-labelledby={`${id}-trigger`}
          className="motion-expand pb-(--spacing-md) text-sm leading-5 text-foreground"
          id={`${id}-panel`}
        >
          {children}
        </section>
      ) : null}
    </div>
  );
}
