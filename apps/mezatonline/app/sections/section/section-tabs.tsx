"use client";

import { useId, useRef, useState } from "react";

import { cn } from "cn";

import { Button } from "../../components/button";
import { SectionItemCard } from "./section-item-card";
import { Section } from "./section-surface";
import type { SectionTabsOptions } from "./types";

export function SectionTabs({
  items,
  label,
  sectionId,
  className,
}: SectionTabsOptions & { className?: string }) {
  const id = useId();
  const buttons = useRef<Array<HTMLButtonElement | null>>([]);
  const [selected, setSelected] = useState(() => items[0]?.id ?? "");

  const index = Math.max(
    0,
    items.findIndex((item) => item.id === selected),
  );

  function select(next: number) {
    const item = items[next];
    if (!item) return;
    setSelected(item.id);
    buttons.current[next]?.focus();
  }

  if (!items.length) return null;

  return (
    <Section asChild>
      <section aria-label={label} className={cn("grid min-w-0 gap-sm", className)} id={sectionId}>
        <div
          aria-label={label}
          className="flex flex-wrap gap-1.5 rounded-xl border border-border bg-card p-1.5"
          role="tablist"
        >
          {items.map((item, n) => (
            <Button
              aria-controls={`${id}-panel-${n}`}
              aria-selected={n === index}
              className={cn(
                "h-auto min-h-9 max-w-full whitespace-normal text-left",
                n === index && "border-primary/30 bg-primary/15",
              )}
              id={`${id}-tab-${n}`}
              key={item.id}
              onClick={() => setSelected(item.id)}
              onKeyDown={(event) => {
                const keys: Record<string, number> = {
                  ArrowLeft: (index + items.length - 1) % items.length,
                  ArrowRight: (index + 1) % items.length,
                  End: items.length - 1,
                  Home: 0,
                };
                const next = keys[event.key];
                if (next === undefined) return;
                event.preventDefault();
                select(next);
              }}
              ref={(node) => {
                buttons.current[n] = node;
              }}
              role="tab"
              tabIndex={n === index ? 0 : -1}
              type="button"
              variant="ghost"
            >
              {item.title}
            </Button>
          ))}
        </div>

        {items.map((item, n) => (
          <div
            aria-labelledby={`${id}-tab-${n}`}
            hidden={n !== index}
            id={`${id}-panel-${n}`}
            key={item.id}
            role="tabpanel"
            tabIndex={n === index ? 0 : -1}
          >
            <SectionItemCard item={item} />
          </div>
        ))}
      </section>
    </Section>
  );
}
