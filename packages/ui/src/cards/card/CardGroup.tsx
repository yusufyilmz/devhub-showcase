"use client";

import {
  type ComponentProps,
  type ReactNode,
  useEffect,
  useId,
  useImperativeHandle,
  useRef,
  useState,
} from "react";

import { ChevronDown } from "lucide-react";

import { cn } from "@shared/theme/cn";

import { Button } from "../../actions/button";
import { Typography } from "../../typography/typography";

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
  /** Reveals a metrics or focus collection once when it enters the viewport. */
  reveal?: boolean;
};

const groupClasses: Record<CardGroupVariant, string> = {
  expandable: "flex flex-col gap-s",
  focus:
    "grid grid-cols-[repeat(auto-fit,minmax(min(100%,14rem),1fr))] gap-sm [&>*]:motion-safe:transition-opacity [&>*]:motion-duration-fast [@media(hover:hover)_and_(pointer:fine)]:[&:has(>*:hover)>*:not(:hover)]:opacity-70",
  metrics: "grid grid-cols-[repeat(auto-fit,minmax(min(100%,11rem),1fr))] gap-sm",
};

function ExpandableRow({ item, defaultOpen }: { item: CardGroupItem; defaultOpen: boolean }) {
  const [open, setOpen] = useState(defaultOpen);
  const regionId = useId();
  return (
    <div className="min-w-0 rounded-lg border border-border/75 bg-card text-card-foreground">
      <Typography as="h3" variant="inherit">
        <Button
          aria-controls={regionId}
          aria-expanded={open}
          className="flex min-h-11 w-full cursor-pointer items-center gap-sm rounded-lg px-md py-sm text-left text-sm font-medium focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring"
          onClick={() => setOpen((value) => !value)}
          type="button"
          unstyled
        >
          {item.thumbnail ? (
            // biome-ignore lint/performance/noImgElement: Cards accept portable image sources.
            <img alt="" className="size-10 shrink-0 rounded-md object-cover" src={item.thumbnail} />
          ) : null}
          <span className="min-w-0 flex-1 wrap-anywhere">{item.title}</span>
          <ChevronDown
            aria-hidden
            className={cn(
              "size-4 shrink-0 text-muted-foreground motion-safe:transition-transform motion-duration-fast",
              open && "rotate-180",
            )}
          />
        </Button>
      </Typography>
      <div
        className={cn(
          "mx-md border-t border-border/60 pt-sm pb-md text-sm leading-relaxed text-muted-foreground",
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
  onFocusCapture,
  reveal = false,
  ref,
  ...props
}: CardGroupProps) {
  const root = useRef<HTMLDivElement>(null);
  const [revealState, setRevealState] = useState<"pending" | "playing" | "complete">("pending");
  const canReveal = reveal && group !== "expandable";
  useImperativeHandle(ref, () => root.current as HTMLDivElement, []);

  useEffect(() => {
    const element = root.current;
    if (
      !canReveal ||
      !element ||
      revealState !== "pending" ||
      typeof IntersectionObserver === "undefined"
    ) {
      return;
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry?.isIntersecting) return;
      observer.disconnect();
      setRevealState((state) => (state === "pending" ? "playing" : state));
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, [canReveal, revealState]);

  return (
    <div
      className={cn(
        groupClasses[group],
        canReveal &&
          revealState === "playing" &&
          "motion-stagger [--motion-stagger-duration:var(--transition-smooth)] [--motion-stagger-step:var(--effect-motion-stagger)]",
        className,
      )}
      data-group={group}
      data-slot="card-group"
      onFocusCapture={(event) => {
        if (canReveal) setRevealState("complete");
        onFocusCapture?.(event);
      }}
      {...props}
      ref={root}
    >
      {group === "expandable"
        ? items.map((item) => (
            <ExpandableRow defaultOpen={item.id === defaultOpenId} item={item} key={item.id} />
          ))
        : children}
    </div>
  );
}
