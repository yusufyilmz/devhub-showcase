"use client";

import { type ComponentProps, type ReactNode, useId, useState } from "react";

import { cn } from "cn";
import { ChevronDown } from "lucide-react";

export type CardGroupVariant = "metrics" | "focus" | "expandable";

export type CardGroupItem = {
  id: string;
  title: string;
  content: ReactNode;
  /** Small decorative image before the title. */
  thumbnail?: string;
};

export type CardGroupProps = Omit<ComponentProps<"div">, "children"> & {
  /** Figma `group`. Metrics is an even grid, focus dims the cards you are not on, expandable is a list of rows. */
  group?: CardGroupVariant;
  /** Cards to lay out in metrics and focus. */
  children?: ReactNode;
  /** Rows for expandable. Each opens on its own. */
  items?: readonly CardGroupItem[];
  /** The row that starts open. */
  defaultOpenId?: string;
};

const groupClasses: Record<CardGroupVariant, string> = {
  expandable: "flex flex-col gap-2",
  focus:
    "grid grid-cols-[repeat(auto-fit,minmax(min(100%,14rem),1fr))] gap-3 [&>*]:motion-safe:transition-opacity [@media(hover:hover)_and_(pointer:fine)]:[&:has(>*:hover)>*:not(:hover)]:opacity-70",
  metrics: "grid grid-cols-[repeat(auto-fit,minmax(min(100%,11rem),1fr))] gap-3",
};

function ExpandableRow({ item, defaultOpen }: { item: CardGroupItem; defaultOpen: boolean }) {
  const [open, setOpen] = useState(defaultOpen);
  const regionId = useId();
  return (
    <div className="min-w-0 rounded-xl border border-border/75 bg-card text-card-foreground">
      <h3>
        <button
          aria-controls={regionId}
          aria-expanded={open}
          className="flex min-h-11 w-full cursor-pointer items-center gap-3 rounded-xl px-4 py-3 text-left text-sm font-medium focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring"
          onClick={() => setOpen((value) => !value)}
          type="button"
        >
          {item.thumbnail ? (
            // biome-ignore lint/performance/noImgElement: Cards accept portable image sources.
            <img alt="" className="size-10 shrink-0 rounded-md object-cover" src={item.thumbnail} />
          ) : null}
          <span className="min-w-0 flex-1 wrap-anywhere">{item.title}</span>
          <ChevronDown
            aria-hidden
            className={cn(
              "size-4 shrink-0 text-muted-foreground motion-safe:transition-transform",
              open && "rotate-180",
            )}
          />
        </button>
      </h3>
      <div
        className={cn(
          "mx-4 border-t border-border/60 pt-3 pb-4 text-sm leading-relaxed text-muted-foreground",
          open && "motion-expand",
        )}
        hidden={!open}
        id={regionId}
      >
        {item.content}
      </div>
    </div>
  );
}

/** Arranges a set of cards, or lists rows that open one at a time or together. */
export function CardGroup({
  children,
  className,
  defaultOpenId,
  group = "metrics",
  items = [],
  ...props
}: CardGroupProps) {
  return (
    <div
      className={cn(groupClasses[group], className)}
      data-group={group}
      data-slot="card-group"
      {...props}
    >
      {group === "expandable"
        ? items.map((item) => (
            <ExpandableRow defaultOpen={item.id === defaultOpenId} item={item} key={item.id} />
          ))
        : children}
    </div>
  );
}
