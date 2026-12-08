"use client";

import { useRef } from "react";

import { cn } from "cn";
import { ArrowLeft, ArrowRight, X } from "lucide-react";

import { Button } from "../../actions/button";
import { StudioButton } from "../../actions/studio-button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "../dialog";
import { galleryLightboxSizes, galleryLightboxStyles } from "./styles";
import type { GalleryLightboxOptions } from "./types";

export function GalleryLightbox({
  items,
  index,
  onIndexChange,
  trigger,
  size,
  label = "Gallery preview",
}: Pick<GalleryLightboxOptions, "items" | "index" | "onIndexChange" | "trigger"> & {
  /** Optional toolbar label; also the fallback description. */
  label?: string;
  size?: "sm" | "md" | "lg";
}) {
  const returnFocus = useRef<HTMLElement | null>(null);
  const active = index === null ? undefined : items[index];
  const position = `${String((index ?? 0) + 1).padStart(2, "0")} / ${String(items.length).padStart(2, "0")}`;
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
          onCloseAutoFocus={(event) => {
            const opener = returnFocus.current;
            returnFocus.current = null;
            if (opener?.isConnected) {
              event.preventDefault();
              opener.focus();
            }
          }}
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
          onOpenAutoFocus={(event) => {
            if (trigger || !(event.target instanceof HTMLElement)) return;
            const { activeElement, body } = event.target.ownerDocument;
            returnFocus.current =
              activeElement instanceof HTMLElement && activeElement !== body ? activeElement : null;
          }}
          showCloseButton={false}
        >
          <div className={galleryLightboxStyles.layout}>
            <div className={galleryLightboxStyles.toolbar}>
              <p className={galleryLightboxStyles.label}>{label}</p>
              <DialogClose asChild>
                <Button aria-label="Close" className="rounded-full" size="icon" variant="ghost">
                  <X aria-hidden="true" />
                </Button>
              </DialogClose>
            </div>
            <div className={galleryLightboxStyles.stage} key={active.id}>
              {active.content}
            </div>
            <div className={galleryLightboxStyles.caption}>
              <div className={galleryLightboxStyles.captionText}>
                <DialogTitle className={galleryLightboxStyles.title}>{active.title}</DialogTitle>
                <DialogDescription className={active.description ? undefined : "sr-only"}>
                  {active.description || label}
                </DialogDescription>
              </div>
              {active.href && (
                <StudioButton href={active.href} variant="outline">
                  {active.actionLabel ?? "Open full page"} ↗
                </StudioButton>
              )}
              {items.length > 1 && (
                <span
                  aria-live="polite"
                  className={cn(galleryLightboxStyles.counter, "max-sm:hidden")}
                >
                  {position}
                </span>
              )}
            </div>
            {items.length > 1 && (
              <nav aria-label="Gallery navigation" className={galleryLightboxStyles.nav}>
                <Button
                  aria-label="Previous item"
                  className={galleryLightboxStyles.navButton}
                  disabled={index === 0}
                  onClick={() => move(-1)}
                  size="icon"
                  variant="ghost"
                >
                  <ArrowLeft aria-hidden="true" />
                </Button>
                <span className={cn(galleryLightboxStyles.counter, "sm:hidden")}>{position}</span>
                <Button
                  aria-label="Next item"
                  className={galleryLightboxStyles.navButton}
                  disabled={index === items.length - 1}
                  onClick={() => move(1)}
                  size="icon"
                  variant="ghost"
                >
                  <ArrowRight aria-hidden="true" />
                </Button>
              </nav>
            )}
          </div>
        </DialogContent>
      )}
    </Dialog>
  );
}

export type { GalleryLightboxItem } from "./types";
