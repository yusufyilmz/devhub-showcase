"use client";

import { cn } from "cn";
import { ArrowLeft, ArrowRight, X } from "lucide-react";

import { Button } from "../../buttons/button";
import { StudioButton } from "../../buttons/studio-button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "../../components/dialog";
import { Flex } from "../../layout/flex";
import { galleryLightboxSizes, galleryLightboxStyles } from "./styles";
import type { GalleryLightboxOptions } from "./types";

export function GalleryLightbox({
  items,
  index,
  onIndexChange,
  trigger,
  size,
}: Pick<GalleryLightboxOptions, "items" | "index" | "onIndexChange" | "trigger"> & {
  size?: "sm" | "md" | "lg";
}) {
  const active = index === null ? undefined : items[index];
  const move = (direction: number) => {
    if (index !== null) onIndexChange(Math.max(0, Math.min(items.length - 1, index + direction)));
  };
  return (
    <Dialog
      onOpenChange={(open) => {
        if (!open) onIndexChange(null);
        else if (items.length > 0) onIndexChange(index ?? 0);
      }}
      open={Boolean(active)}
    >
      {trigger && <DialogTrigger asChild>{trigger}</DialogTrigger>}
      {active && (
        <DialogContent
          className={cn(galleryLightboxStyles.dialog, size && galleryLightboxSizes[size])}
          data-size={size}
          onKeyDown={(event) => {
            if (
              event.defaultPrevented ||
              (event.target instanceof HTMLElement &&
                event.target.closest(
                  "input, textarea, select, [role='tablist'], [contenteditable]",
                ))
            )
              return;
            if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
              event.preventDefault();
              move(event.key === "ArrowLeft" ? -1 : 1);
            }
          }}
          showCloseButton={false}
        >
          <Flex className="min-w-0" direction="column" gap="lg">
            <header className={galleryLightboxStyles.header}>
              <DialogTitle>{active.title}</DialogTitle>
              <DialogDescription>{active.description || "Gallery preview"}</DialogDescription>
              <DialogClose asChild>
                <Button
                  aria-label="Close"
                  className={galleryLightboxStyles.close}
                  size="icon"
                  variant="ghost"
                >
                  <X aria-hidden="true" />
                </Button>
              </DialogClose>
            </header>
            <div className={galleryLightboxStyles.stage} key={active.id}>
              {active.content}
            </div>
            <nav aria-label="Gallery navigation" className={galleryLightboxStyles.controls}>
              <Button
                aria-label="Previous item"
                disabled={index === 0}
                onClick={() => move(-1)}
                size="icon"
                variant="outline"
              >
                <ArrowLeft aria-hidden="true" />
              </Button>
              <span aria-live="polite" className="px-xs text-sm text-muted-foreground tabular-nums">
                {(index ?? 0) + 1} / {items.length}
              </span>
              <Button
                aria-label="Next item"
                disabled={index === items.length - 1}
                onClick={() => move(1)}
                size="icon"
                variant="outline"
              >
                <ArrowRight aria-hidden="true" />
              </Button>
              {active.href && (
                <StudioButton href={active.href} variant="outline">
                  {active.actionLabel ?? "Open full page"} ↗
                </StudioButton>
              )}
            </nav>
            <nav aria-label="Gallery thumbnails" className={galleryLightboxStyles.thumbnails}>
              {items.map((item, itemIndex) => (
                <Button
                  aria-label={`Show ${item.title}`}
                  aria-pressed={itemIndex === index}
                  className={galleryLightboxStyles.thumbnail}
                  key={item.id}
                  onClick={() => onIndexChange(itemIndex)}
                  variant="outline"
                >
                  <span aria-hidden="true" className={galleryLightboxStyles.thumbnailArt}>
                    {item.thumbnail}
                  </span>
                  <span className={galleryLightboxStyles.thumbnailTitle}>{item.title}</span>
                </Button>
              ))}
            </nav>
          </Flex>
        </DialogContent>
      )}
    </Dialog>
  );
}

export type { GalleryLightboxItem } from "./types";
