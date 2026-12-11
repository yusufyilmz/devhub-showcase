"use client";

import { type ComponentProps, type ReactNode, useState } from "react";

import * as DialogPrimitive from "@radix-ui/react-dialog";
import { cn } from "cn";
import { ArrowLeft, ArrowRight, ArrowUpRight, X } from "lucide-react";

import { IconButton } from "../../actions/icon-button";
import { studioButtonVariants } from "../../actions/studio-button/styles";
import { useThemeScope } from "../../theme/theme-scope/context";
import { useReturnFocus } from "../return-focus";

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

function LightboxNav({ index, ids, onMove }: { index: number; ids: string[]; onMove: Move }) {
  return (
    <nav
      aria-label="Gallery navigation"
      className="flex items-center justify-between gap-(--spacing-sm) px-(--spacing-md) pb-(--spacing-md)"
    >
      <IconButton
        aria-label="Previous item"
        disabled={index === 0}
        onClick={() => onMove(-1)}
        size="lg"
        variant="ghost"
      >
        <ArrowLeft aria-hidden />
      </IconButton>
      <LightboxProgress ids={ids} index={index} />
      <IconButton
        aria-label="Next item"
        disabled={index === ids.length - 1}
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
      className="flex shrink-0 flex-col items-center gap-(--spacing-xs)"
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
  ids: string[];
  label?: string;
  showImageLabels: boolean;
  className?: string;
  onMove: Move;
  hasTrigger: boolean;
  hasActions: boolean;
};

function LightboxStage({ item }: { item: LightboxItem }) {
  const [media, setMedia] = useState<{ current: LightboxItem; previous?: LightboxItem }>({
    current: item,
  });
  if (media.current !== item) {
    setMedia({
      current: item,
      previous: media.current.id === item.id ? media.previous : media.current,
    });
  }

  return (
    <div className="absolute inset-0" data-slot="lightbox-stage">
      {(media.previous ? [media.previous, item] : [item]).map((entry) => {
        const previous = entry.id !== item.id;
        return (
          <div
            aria-hidden={previous || undefined}
            className={cn(
              "absolute inset-0 flex items-center justify-center overflow-hidden [&>img]:size-full [&>img]:object-contain",
              previous && "motion-lightbox-exit",
              !previous && media.previous && "motion-fade",
            )}
            inert={previous || undefined}
            key={entry.id}
            onAnimationEnd={
              previous
                ? (event) => {
                    if (event.target === event.currentTarget) setMedia({ current: item });
                  }
                : undefined
            }
          >
            {entry.content}
          </div>
        );
      })}
    </div>
  );
}

function LightboxPanel({
  item,
  index,
  ids,
  label,
  showImageLabels,
  className,
  onMove,
  hasTrigger,
  hasActions,
  ref,
}: LightboxPanelProps & Pick<ComponentProps<typeof DialogPrimitive.Content>, "ref">) {
  const scope = useThemeScope();
  const focus = useReturnFocus();
  return (
    <DialogPrimitive.Content
      {...scope}
      {...(hasTrigger ? {} : focus)}
      aria-modal="true"
      className={cn(
        "fixed top-1/2 left-1/2 z-50 flex max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-180 -translate-x-1/2 -translate-y-1/2 flex-col overflow-y-auto rounded-2xl border border-border bg-card text-card-foreground shadow-lg outline-none motion-modal-panel",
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
      ref={ref}
    >
      <div className="relative aspect-video shrink-0 bg-muted max-sm:aspect-4/3">
        <LightboxStage item={item} />
        <div className="absolute inset-x-0 top-0 flex items-center justify-center gap-(--spacing-sm) p-(--spacing-md)">
          {label ? (
            <span className="rounded-full bg-card px-3 py-1.5 font-mono text-foreground text-xs">
              {label}
            </span>
          ) : null}
          <DialogPrimitive.Close asChild>
            <IconButton
              aria-label="Close"
              className={cn("absolute top-(--spacing-md) right-(--spacing-md)", controlClass)}
              variant="ghost"
            >
              <X aria-hidden />
            </IconButton>
          </DialogPrimitive.Close>
        </div>
      </div>

      <div className="px-(--spacing-md) py-(--spacing-md)">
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
          {hasActions ? (
            <div className="mt-(--spacing-xs) flex min-h-8 justify-center">
              {item.href ? (
                <a
                  className={studioButtonVariants({ size: "sm", variant: "outline" })}
                  href={item.href}
                >
                  {item.actionLabel ?? "Open full page"}
                  <ArrowUpRight aria-hidden />
                </a>
              ) : null}
            </div>
          ) : null}
        </div>
      </div>
      {ids.length > 1 ? <LightboxNav ids={ids} index={index} onMove={onMove} /> : null}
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
  const [last, setLast] = useState<{ item: LightboxItem; index: number }>();
  if (active && index !== null && (last?.item !== active || last.index !== index)) {
    setLast({ index, item: active });
  }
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
          className="fixed inset-0 z-50 bg-black/50 motion-modal-scrim"
        />
        {last ? (
          <LightboxPanel
            className={className}
            hasActions={items.some((entry) => Boolean(entry.href))}
            hasTrigger={Boolean(trigger)}
            ids={items.map((entry) => entry.id)}
            index={last.index}
            item={last.item}
            label={label}
            onMove={move}
            showImageLabels={showImageLabels}
          />
        ) : null}
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  );
}
