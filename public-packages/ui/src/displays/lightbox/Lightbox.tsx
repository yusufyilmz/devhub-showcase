"use client";

import { type ComponentProps, type ReactNode, useState } from "react";

import * as DialogPrimitive from "@radix-ui/react-dialog";
import { ArrowLeft, ArrowRight, ArrowUpRight, X } from "lucide-react";

import { Button, buttonVariants } from "../../actions/button";
import { useReturnFocus } from "../../overlays/useReturnFocus";
import { cn } from "../../styles/cn";
import { useThemeScope } from "../../theme/providers/theme-scope/theme-scope-context";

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
  /** A scrollable stage for interactive previews. Only the active preview is mounted. */
  layout?: "media" | "preview";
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

const controlClass = "size-12 rounded-full bg-card text-foreground";

function LightboxNav({ index, ids, onMove }: { index: number; ids: string[]; onMove: Move }) {
  return (
    <nav
      aria-label="Gallery navigation"
      className="col-span-full flex items-center justify-between gap-s px-md pt-sm pb-md sm:contents"
    >
      <Button
        aria-label="Previous item"
        className={cn(
          controlClass,
          "sm:relative sm:col-span-full sm:row-start-1 sm:ml-(--spacing-md) sm:self-center sm:justify-self-start",
        )}
        disabled={index === 0}
        onClick={() => onMove(-1)}
        presentation="icon"
        size="lg"
        variant="ghost"
      >
        <ArrowLeft aria-hidden className="size-5" />
      </Button>
      <LightboxProgress ids={ids} index={index} />
      <Button
        aria-label="Next item"
        className={cn(
          controlClass,
          "sm:relative sm:col-span-full sm:row-start-1 sm:mr-(--spacing-md) sm:self-center sm:justify-self-end",
        )}
        disabled={index === ids.length - 1}
        onClick={() => onMove(1)}
        presentation="icon"
        size="lg"
        variant="ghost"
      >
        <ArrowRight aria-hidden className="size-5" />
      </Button>
    </nav>
  );
}

function LightboxProgress({ ids, index }: { ids: string[]; index: number }) {
  return (
    <div
      className="flex min-w-0 flex-col items-center gap-xs sm:col-start-2 sm:row-start-2 sm:mr-(--spacing-lg) sm:max-w-44 sm:self-center"
      data-slot="lightbox-progress"
    >
      <div aria-hidden className="flex max-w-full items-center gap-s overflow-hidden">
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
      <span
        aria-live="polite"
        className="font-mono text-xs leading-[1.4] font-medium text-muted-foreground"
      >
        {`${pad(index + 1)} / ${pad(ids.length)}`}
      </span>
    </div>
  );
}

type LightboxPanelProps = Pick<LightboxProps, "layout"> & {
  item: LightboxItem;
  index: number;
  ids: string[];
  label?: string;
  showImageLabels: boolean;
  className?: string;
  onMove: Move;
  hasTrigger: boolean;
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
  layout,
  index,
  ids,
  label,
  showImageLabels,
  className,
  onMove,
  hasTrigger,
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
        "fixed inset-0 z-50 m-auto grid h-fit max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-180 grid-cols-[minmax(0,1fr)_auto] auto-rows-max overflow-y-auto rounded-2xl bg-card text-card-foreground shadow-xl outline-none motion-modal-panel sm:gap-y-(--spacing-md) sm:pb-lg",
        className,
      )}
      data-slot="lightbox"
      onKeyDown={(event) => {
        if (
          event.defaultPrevented ||
          (event.target instanceof Element &&
            event.target.closest("input, textarea, select, [role='tablist'], [contenteditable]"))
        )
          return;
        if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
          event.preventDefault();
          onMove(event.key === "ArrowLeft" ? -1 : 1);
        }
      }}
      ref={ref}
    >
      <div
        className={cn(
          "relative col-span-full row-start-1 w-full bg-muted",
          layout === "preview" ? "pt-[4.5rem]" : "aspect-video max-sm:aspect-4/3",
        )}
      >
        {layout === "preview" ? (
          <div
            className="max-h-[60dvh] overflow-auto overscroll-contain sm:px-20"
            data-slot="lightbox-stage"
            key={item.id}
          >
            {item.content}
          </div>
        ) : (
          <LightboxStage item={item} />
        )}
        <div className="absolute inset-x-0 top-0 flex items-center justify-center gap-sm p-sm sm:p-md">
          {label ? (
            <span className="mt-2.5 max-w-[calc(100%-7rem)] truncate rounded-full bg-card px-sm py-1.5 font-mono text-xs leading-[1.4] font-medium text-foreground">
              {label}
            </span>
          ) : null}
          <DialogPrimitive.Close asChild>
            <Button
              aria-label="Close"
              className={cn(
                "absolute top-(--spacing-sm) right-(--spacing-sm) sm:top-(--spacing-md) sm:right-(--spacing-md)",
                controlClass,
              )}
              presentation="icon"
              variant="ghost"
            >
              <X aria-hidden className="size-5" />
            </Button>
          </DialogPrimitive.Close>
        </div>
      </div>

      <div
        className={cn(
          "col-span-full min-w-0 px-md pt-sm sm:px-lg sm:pt-0",
          ids.length > 1 ? "sm:col-span-1 sm:col-start-1 sm:row-start-2" : "pb-md sm:pb-0",
        )}
      >
        <div className="flex min-w-0 flex-col gap-s">
          <DialogPrimitive.Title
            className={cn(
              "text-lg leading-tight font-semibold wrap-anywhere text-foreground sm:text-xl",
              !showImageLabels && "sr-only",
            )}
          >
            {item.title}
          </DialogPrimitive.Title>
          <DialogPrimitive.Description
            className={cn(
              "text-sm leading-normal wrap-anywhere text-muted-foreground",
              !(showImageLabels && item.description) && "sr-only",
            )}
          >
            {item.description ?? label ?? item.title}
          </DialogPrimitive.Description>
          {item.href ? (
            <div className="mt-xs flex min-h-8 justify-center">
              <a className={buttonVariants({ size: "sm", variant: "outline" })} href={item.href}>
                {item.actionLabel ?? "Open full page"}
                <ArrowUpRight aria-hidden />
              </a>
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
  layout,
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
            hasTrigger={Boolean(trigger)}
            ids={items.map((entry) => entry.id)}
            index={last.index}
            item={last.item}
            label={label}
            layout={layout}
            onMove={move}
            showImageLabels={showImageLabels}
          />
        ) : null}
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  );
}
