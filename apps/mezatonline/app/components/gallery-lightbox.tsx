"use client";

import { type ReactElement, type ReactNode, useCallback } from "react";

import { ArrowLeft, ArrowRight, X } from "lucide-react";

import { Button } from "./button";
import { DecorativeIcon } from "./decorative-icon";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "./dialog";

export type GalleryLightboxItem = {
  content: ReactNode;
  description?: string;
  href?: string;
  id: string;
  thumbnail: ReactNode;
  title: string;
};

export type GalleryLightboxLabels = {
  close: string;
  navigation: string;
  next: string;
  openFullPage: string;
  previous: string;
  preview: string;
  showImage: string;
};

export function GalleryLightbox({
  index,
  items,
  labels,
  onIndexChange,
  trigger,
}: {
  index: number | null;
  items: GalleryLightboxItem[];
  labels: GalleryLightboxLabels;
  onIndexChange: (index: number | null) => void;
  trigger?: ReactElement;
}) {
  const active = index === null ? undefined : items[index];
  const move = useCallback(
    (direction: number) => {
      if (index !== null) {
        onIndexChange(Math.max(0, Math.min(items.length - 1, index + direction)));
      }
    },
    [index, items.length, onIndexChange],
  );

  return (
    <Dialog
      onOpenChange={(open) => {
        if (!open) onIndexChange(null);
        else if (items.length > 0) onIndexChange(index ?? 0);
      }}
      open={Boolean(active)}
    >
      {trigger ? <DialogTrigger asChild>{trigger}</DialogTrigger> : null}
      {active ? (
        <DialogContent
          className="min-w-0 gap-6 border-border/75 sm:max-w-3xl"
          onKeyDown={(event) => {
            if (
              event.defaultPrevented ||
              (event.target instanceof HTMLElement &&
                event.target.closest(
                  "input, textarea, select, [role='tablist'], [contenteditable]",
                ))
            ) {
              return;
            }
            if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
              event.preventDefault();
              move(event.key === "ArrowLeft" ? -1 : 1);
            }
          }}
          showCloseButton={false}
        >
          <header className="flex min-w-0 flex-col gap-1 pe-10">
            <DialogTitle>{active.title}</DialogTitle>
            <DialogDescription>{active.description ?? labels.preview}</DialogDescription>
            <DialogClose asChild>
              <Button
                aria-label={labels.close}
                className="absolute top-4 right-4"
                size="icon"
                variant="ghost"
              >
                <DecorativeIcon icon={X} />
              </Button>
            </DialogClose>
          </header>
          <div
            className="grid min-h-0 min-w-0 place-items-center overflow-auto rounded-lg border border-border/60 bg-muted/40 [&>img]:max-h-[min(55dvh,32rem)] [&>img]:w-full [&>img]:object-contain"
            key={active.id}
          >
            {active.content}
          </div>
          {items.length > 1 ? (
            <>
              <nav
                aria-label={labels.navigation}
                className="flex flex-wrap items-center justify-center gap-2"
              >
                <Button
                  aria-label={labels.previous}
                  disabled={index === 0}
                  onClick={() => move(-1)}
                  size="icon"
                  type="button"
                  variant="outline"
                >
                  <DecorativeIcon className="rtl:-scale-x-100" icon={ArrowLeft} />
                </Button>
                <span
                  aria-live="polite"
                  className="px-2 text-sm text-muted-foreground tabular-nums"
                >
                  {(index ?? 0) + 1} / {items.length}
                </span>
                <Button
                  aria-label={labels.next}
                  disabled={index === items.length - 1}
                  onClick={() => move(1)}
                  size="icon"
                  type="button"
                  variant="outline"
                >
                  <DecorativeIcon className="rtl:-scale-x-100" icon={ArrowRight} />
                </Button>
                {active.href ? (
                  <Button asChild type="button" variant="outline">
                    <a href={active.href} rel="noreferrer" target="_blank">
                      {labels.openFullPage}
                    </a>
                  </Button>
                ) : null}
              </nav>
              <nav
                aria-label={labels.navigation}
                className="flex min-w-0 gap-2 overflow-x-auto p-1"
              >
                {items.map((item, itemIndex) => (
                  <Button
                    aria-label={`${labels.showImage} ${item.title}`}
                    aria-pressed={itemIndex === index}
                    className="relative isolate h-16 w-24 shrink-0 overflow-hidden rounded-lg border-border/60 bg-muted p-0 aria-pressed:border-primary/70 aria-pressed:bg-primary/10"
                    key={item.id}
                    onClick={() => onIndexChange(itemIndex)}
                    type="button"
                    variant="outline"
                  >
                    <span
                      aria-hidden="true"
                      className="absolute inset-0 grid place-items-center overflow-hidden [&_img]:h-full [&_img]:w-full [&_img]:object-cover"
                    >
                      {item.thumbnail}
                    </span>
                  </Button>
                ))}
              </nav>
            </>
          ) : null}
        </DialogContent>
      ) : null}
    </Dialog>
  );
}
