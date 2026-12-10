"use client";

import { type KeyboardEvent, type ReactNode, useId, useRef, useState } from "react";

import { cn } from "cn";

import { Button } from "../../actions/button";

export type ContentTabsItem = {
  id: string;
  title: ReactNode;
  content: ReactNode;
};

export type ContentTabsProps = {
  items: ContentTabsItem[];
  /** Names the tab list for assistive technology. */
  label: string;
  /** The tab that is selected first. Defaults to the first item. */
  defaultSelectedId?: string;
  className?: string;
  id?: string;
};

/** Switches between related panels of content. Arrow keys, Home and End move between tabs. */
export function ContentTabs({ items, label, defaultSelectedId, className, id }: ContentTabsProps) {
  const initialIndex = Math.max(
    0,
    items.findIndex((item) => item.id === defaultSelectedId),
  );
  const [selectedIndex, setSelectedIndex] = useState(initialIndex);
  const baseId = useId();
  const buttons = useRef<Array<HTMLButtonElement | null>>([]);

  if (!items.length) return null;

  const index = Math.min(selectedIndex, items.length - 1);

  function select(next: number) {
    setSelectedIndex(next);
    buttons.current[next]?.focus();
  }

  function handleKeyDown(event: KeyboardEvent<HTMLButtonElement>) {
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
  }

  return (
    <section
      aria-label={label}
      className={cn("flex flex-col gap-(--spacing-lg)", className)}
      id={id}
    >
      <div aria-label={label} className="flex flex-wrap gap-(--spacing-sm)" role="tablist">
        {items.map((item, n) => {
          const selected = n === index;
          return (
            <Button
              aria-controls={`${baseId}-panel-${n}`}
              aria-selected={selected}
              className="h-11 rounded-lg px-(--spacing-md)"
              id={`${baseId}-tab-${n}`}
              key={item.id}
              onClick={() => setSelectedIndex(n)}
              onKeyDown={handleKeyDown}
              ref={(node) => {
                buttons.current[n] = node;
              }}
              role="tab"
              tabIndex={selected ? 0 : -1}
              variant={selected ? "outline" : "ghost"}
            >
              {item.title}
            </Button>
          );
        })}
      </div>

      {items.map((item, n) => (
        <div
          aria-labelledby={`${baseId}-tab-${n}`}
          className="rounded-xl border border-border bg-card p-(--spacing-md) text-card-foreground"
          hidden={n !== index}
          id={`${baseId}-panel-${n}`}
          key={item.id}
          role="tabpanel"
        >
          {item.content}
        </div>
      ))}
    </section>
  );
}
