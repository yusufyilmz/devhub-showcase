"use client";

import type { ReactNode } from "react";

import * as DialogPrimitive from "@radix-ui/react-dialog";
import { cn } from "cn";
import { ArrowLeft, ArrowRight, ArrowUpRight, X } from "lucide-react";

import { buttonVariants } from "../../actions/button/styles";
import { IconButton } from "../../actions/icon-button";
import { useThemeScope } from "../../theme/theme-scope/context";

export type LightboxItem = {
  id: string;
  title: string;
  description?: string;
  /** The media shown in the stage, such as an image or a preview. */
  content: ReactNode;
  /** When set, the caption shows a link to this address. */
  href?: string;
  /** Label for the link. Defaults to "Open full page". */
  actionLabel?: string;
};

export type LightboxProps = {
  items: LightboxItem[];
  /** The visible item, or null when the lightbox is closed. */
  index: number | null;
  onIndexChange: (index: number | null) => void;
  /** Element that opens the lightbox at the first item when activated. */
  trigger?: ReactNode;
  /** Small label in the toolbar. Omit it to hide the label. */
  label?: string;
  /** Show the title and description under the stage. Hidden labels stay available to assistive technology. */
  showImageLabels?: boolean;
  className?: string;
};

type Move = (direction: 1 | -1) => void;

function pad(value: number) {
  return String(value).padStart(2, "0");
}

const controlClass = "rounded-full bg-card text-foreground shadow-sm";

function LightboxNav({ index, total, onMove }: { index: number; total: number; onMove: Move }) {
  return (
    <nav
      aria-label="Gallery navigation"
      className="absolute inset-x-0 top-1/2 flex -translate-y-1/2 justify-between px-(--spacing-md)"
    >
      <IconButton
        aria-label="Previous item"
        className={controlClass}
        disabled={index === 0}
        onClick={() => onMove(-1)}
        size="lg"
        variant="ghost"
      >
        <ArrowLeft aria-hidden />
      </IconButton>
      <IconButton
        aria-label="Next item"
        className={controlClass}
        disabled={index === total - 1}
        onClick={() => onMove(1)}
        size="lg"
        variant="ghost"
      >
        <ArrowRight aria-hidden />
      </IconButton>
    </nav>
  );
}

function LightboxProgress({ ids, index }: { ids: string[]; index: number }) {
  return (
    <div
      className="flex shrink-0 flex-col items-end gap-(--spacing-xs)"
      data-slot="lightbox-progress"
    >
      <div aria-hidden className="flex items-center gap-(--spacing-s)">
        {ids.map((id, position) => (
          <span
            className={cn(
              "h-1.5 rounded-full",
              position === index ? "w-10 bg-primary" : "w-3 bg-border",
            )}
            key={id}
          />
        ))}
      </div>
      <span aria-live="polite" className="font-mono text-muted-foreground text-xs">
        {`${pad(index + 1)} / ${pad(ids.length)}`}
      </span>
    </div>
  );
}

type LightboxPanelProps = {
  item: LightboxItem;
  index: number;
  items: LightboxItem[];
  label?: string;
  showImageLabels: boolean;
  className?: string;
  onMove: Move;
};

function LightboxPanel({
  item,
  index,
  items,
  label,
  showImageLabels,
  className,
  onMove,
}: LightboxPanelProps) {
  const scope = useThemeScope();
  const total = items.length;
  return (
    <DialogPrimitive.Content
      {...scope}
      className={cn(
        "fixed top-1/2 left-1/2 z-50 flex w-[calc(100%-2rem)] max-w-180 -translate-x-1/2 -translate-y-1/2 flex-col overflow-hidden rounded-2xl border border-border bg-card text-card-foreground shadow-lg outline-none motion-reveal",
        className,
      )}
      data-slot="lightbox"
      onKeyDown={(event) => {
        if (event.defaultPrevented) return;
        if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
          event.preventDefault();
          onMove(event.key === "ArrowLeft" ? -1 : 1);
        }
      }}
    >
      <div className="relative aspect-video bg-muted max-sm:aspect-4/3">
        <div
          className="flex size-full items-center justify-center overflow-hidden [&>img]:size-full [&>img]:object-contain"
          data-slot="lightbox-stage"
          key={item.id}
        >
          {item.content}
        </div>
        <div className="absolute inset-x-0 top-0 flex items-start justify-between gap-(--spacing-sm) p-(--spacing-md)">
          {label ? (
            <span className="rounded-full bg-card px-3 py-1.5 font-mono text-foreground text-xs">
              {label}
            </span>
          ) : (
            <span />
          )}
          <DialogPrimitive.Close asChild>
            <IconButton aria-label="Close" className={controlClass} variant="ghost">
              <X aria-hidden />
            </IconButton>
          </DialogPrimitive.Close>
        </div>
        {total > 1 ? <LightboxNav index={index} onMove={onMove} total={total} /> : null}
      </div>

      <div className="flex items-end justify-between gap-(--spacing-lg) p-(--spacing-lg)">
        <div className="flex min-w-0 flex-col gap-(--spacing-s)">
          <DialogPrimitive.Title
            className={cn("font-semibold text-foreground text-xl", !showImageLabels && "sr-only")}
          >
            {item.title}
          </DialogPrimitive.Title>
          <DialogPrimitive.Description
            className={cn(
              "text-muted-foreground text-sm",
              !(showImageLabels && item.description) && "sr-only",
            )}
          >
            {item.description ?? label ?? item.title}
          </DialogPrimitive.Description>
          {item.href ? (
            <a
              className={cn(
                buttonVariants({ size: "sm", variant: "outline" }),
                "mt-(--spacing-xs) self-start",
              )}
              href={item.href}
            >
              {item.actionLabel ?? "Open full page"}
              <ArrowUpRight aria-hidden />
            </a>
          ) : null}
        </div>

        {total > 1 ? <LightboxProgress ids={items.map((entry) => entry.id)} index={index} /> : null}
      </div>
    </DialogPrimitive.Content>
  );
}

/**
 * A full-screen preview of one item in a set, with previous and next controls, a position counter
 * and keyboard arrows. Escape and the close button close it. Radix traps focus and returns it to the
 * element that opened the lightbox. Portal content spreads the theme scope of the opening page.
 */
export function Lightbox({
  items,
  index,
  onIndexChange,
  trigger,
  label,
  showImageLabels = true,
  className,
}: LightboxProps) {
  const scope = useThemeScope();
  const active = index === null ? undefined : items[index];
  const move: Move = (direction) => {
    if (index === null) return;
    const next = index + direction;
    if (next >= 0 && next < items.length) onIndexChange(next);
  };

  return (
    <DialogPrimitive.Root
      onOpenChange={(open) => {
        if (open) onIndexChange(index ?? 0);
        else onIndexChange(null);
      }}
      open={Boolean(active)}
    >
      {trigger ? <DialogPrimitive.Trigger asChild>{trigger}</DialogPrimitive.Trigger> : null}
      <DialogPrimitive.Portal>
        <DialogPrimitive.Overlay
          {...scope}
          className="fixed inset-0 z-50 bg-foreground/40 motion-fade"
        />
        {active && index !== null ? (
          <LightboxPanel
            className={className}
            index={index}
            item={active}
            items={items}
            label={label}
            onMove={move}
            showImageLabels={showImageLabels}
          />
        ) : null}
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  );
}
