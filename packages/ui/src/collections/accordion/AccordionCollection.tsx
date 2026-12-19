"use client";

import type { ReactNode } from "react";

import { cn } from "@shared/theme/cn";

import { DisclosureItem, type DisclosureItemPresentation } from "../disclosure-item";
import {
  chapter,
  disclosureFrame,
  disclosureTitle,
  numberedAnswer,
  numberedQuestion,
} from "../disclosure-item/styles";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "./Accordion";

export type AccordionCollectionItem = {
  id: string;
  title: ReactNode;
  content: ReactNode;
  disabled?: boolean;
};
type CommonProps = {
  "data-renderer"?: string;
  "data-slot"?: string;
  items: AccordionCollectionItem[];
  label: string;
  defaultOpenItemId?: string;
  className?: string;
  id?: string;
};
export type AccordionCollectionProps = CommonProps &
  (
    | { presentation: "reveal"; type?: never; value?: never; onValueChange?: never }
    | {
        type?: "multiple";
        presentation?: Exclude<DisclosureItemPresentation, "reveal">;
        value?: string[];
        onValueChange?: (value: string[]) => void;
      }
    | {
        type: "single";
        presentation?: Exclude<DisclosureItemPresentation, "reveal">;
        value?: string;
        onValueChange?: (value: string) => void;
      }
  );

/** Data-driven accordion. Multiple remains the default for existing independent questions. */
export function AccordionCollection({
  items,
  label,
  defaultOpenItemId,
  presentation = "plain",
  className,
  id,
  "data-renderer": renderer,
  "data-slot": slot,
  ...props
}: AccordionCollectionProps) {
  if (!items.length) return null;
  const numbered = presentation === "numbered";
  const gap = numbered ? "grid gap-sm" : "grid gap-md";
  const rows = items.map((item, index) => (
    <AccordionItem
      className={cn(
        disclosureFrame(presentation),
        presentation === "chapter" && "border-b-0",
        numbered && "last:border-b last:data-[state=open]:border-b-2",
      )}
      data-presentation={presentation}
      disabled={item.disabled}
      key={item.id}
      value={item.id}
    >
      {presentation === "chapter" ? (
        <div className={chapter.row}>
          <AccordionTrigger
            className={cn(
              chapter.trigger,
              "py-0 focus-visible:outline-none [&_[data-slot=disclosure-indicator]]:size-5 [&_[data-slot=disclosure-indicator]]:text-primary @sm:[&_[data-slot=disclosure-indicator]]:size-6",
            )}
          >
            <span className={chapter.number}>{String(index + 1).padStart(2, "0")}</span>
            <span className="min-w-0 flex-1 wrap-anywhere">{item.title}</span>
          </AccordionTrigger>
          <AccordionContent className={cn("pb-0", chapter.answer, chapter.indent)}>
            {item.content}
          </AccordionContent>
        </div>
      ) : (
        <>
          <AccordionTrigger
            className={cn(
              numbered && numberedQuestion,
              numbered && "p-md @sm:p-xl data-[state=open]:pb-md",
              disclosureTitle(presentation),
            )}
          >
            {numbered && (
              <span className="shrink-0 font-mono text-xs font-medium text-primary">
                {String(index + 1).padStart(2, "0")}
              </span>
            )}
            <span className="min-w-0 flex-1 wrap-anywhere">{item.title}</span>
          </AccordionTrigger>
          <AccordionContent
            className={cn("text-muted-foreground", numbered && "px-md @sm:px-xl @sm:pb-xl")}
          >
            {numbered ? <div className={numberedAnswer}>{item.content}</div> : item.content}
          </AccordionContent>
        </>
      )}
    </AccordionItem>
  ));
  return (
    <section
      aria-label={label}
      className={cn("min-w-0", className)}
      data-renderer={renderer}
      data-slot={slot}
      id={id}
    >
      {presentation === "reveal" ? (
        <div className="grid gap-md">
          {items.map((item) => (
            <DisclosureItem
              defaultOpen={item.id === defaultOpenItemId}
              key={item.id}
              presentation="reveal"
              title={item.title}
            >
              {item.content}
            </DisclosureItem>
          ))}
        </div>
      ) : props.type === "single" ? (
        <Accordion className={gap} collapsible defaultValue={defaultOpenItemId} {...props}>
          {rows}
        </Accordion>
      ) : (
        <Accordion
          className={gap}
          defaultValue={defaultOpenItemId ? [defaultOpenItemId] : []}
          {...props}
          type="multiple"
        >
          {rows}
        </Accordion>
      )}
    </section>
  );
}
