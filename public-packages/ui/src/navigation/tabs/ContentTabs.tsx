"use client";

import { type ReactNode, useRef, useState } from "react";

import { Card } from "../../cards/card";
import { cn } from "../../styles/cn";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./Tabs";

export type ContentTabsItem = {
  id: string;
  title: ReactNode;
  /** Optional panel copy, independent of the short tab label. */
  heading?: ReactNode;
  description?: ReactNode;
  content: ReactNode;
  disabled?: boolean;
};
export type ContentTabsProps = {
  items: ContentTabsItem[];
  label: string;
  defaultSelectedId?: string;
  selectedId?: string;
  onSelectedIdChange?: (id: string) => void;
  className?: string;
  id?: string;
};

/** A data adapter for Tabs. Selection follows item identity when the host reorders panels. */
export function ContentTabs({
  items,
  label,
  defaultSelectedId,
  selectedId,
  onSelectedIdChange,
  className,
  id,
  ...props
}: ContentTabsProps) {
  // Radix sends the same selection from focus and mouse-down during one pointer event.
  const pending = useRef<string | null>(null);
  const [localId, setLocalId] = useState(defaultSelectedId);
  const requested = selectedId ?? localId;
  const active =
    items.find((item) => !item.disabled && item.id === requested) ??
    items.find((item) => !item.disabled);
  if (!items.length) return null;
  return (
    <section aria-label={label} className={cn("min-w-0", className)} id={id} {...props}>
      <Tabs
        className="gap-lg"
        onValueChange={(value) => {
          if (pending.current === value) return;
          pending.current = value;
          queueMicrotask(() => {
            pending.current = null;
          });
          if (selectedId === undefined) setLocalId(value);
          onSelectedIdChange?.(value);
        }}
        value={active?.id ?? ""}
      >
        <TabsList
          aria-label={label}
          className="w-full flex-wrap gap-sm p-0 group-data-[orientation=horizontal]/tabs:h-auto"
        >
          {items.map((item) => (
            <TabsTrigger
              className="h-auto min-h-11 max-w-full min-w-0 flex-1 basis-20 rounded-lg px-sm data-[state=active]:bg-card"
              disabled={item.disabled}
              key={item.id}
              value={item.id}
            >
              {typeof item.title === "string" ? (
                <span className="min-w-0 wrap-anywhere whitespace-normal">{item.title}</span>
              ) : (
                item.title
              )}
            </TabsTrigger>
          ))}
        </TabsList>
        {items.map((item) => (
          <TabsContent forceMount hidden={item !== active} key={item.id} value={item.id}>
            <Card
              className="bg-linear-to-br from-primary/4 to-card shadow-sm"
              description={item.description}
              title={item.heading}
            >
              {item.content}
            </Card>
          </TabsContent>
        ))}
      </Tabs>
    </section>
  );
}
