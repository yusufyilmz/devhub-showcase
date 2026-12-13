"use client";

import type { ReactNode } from "react";

import { cn } from "cn";
import { Image as ImageIcon } from "lucide-react";

import { Button } from "../../actions/button";
import { Badge } from "../../core/badge";

export type PreviewThumbnailProps = {
  className?: string;
  headline?: string;
  kicker?: string;
  kind?: "template" | "page" | "app";
  siteName?: string;
  summary?: string;
  tileLabel?: string;
};

const KIND_LABEL = { app: "App", page: "Page", template: "Landing" } as const;

/** Neutral editable sample preview for template, page and app catalogue cards. */
export function PreviewThumbnail({
  className,
  headline = "Build your world",
  kicker = "YOUR SITE",
  kind = "template",
  siteName = "my space.",
  summary = "Tell your story in your own style",
  tileLabel,
}: PreviewThumbnailProps) {
  return (
    <div
      className={cn(
        "flex flex-col gap-5 rounded-md border border-border bg-card p-[18px]",
        className,
      )}
      data-kind={kind}
      data-slot="preview-thumbnail"
    >
      <div className="flex items-center justify-between">
        <p className="text-sm leading-tight font-semibold text-foreground">{siteName}</p>
        <p className="font-mono text-xs font-medium whitespace-pre text-muted-foreground">
          {"HOME    ABOUT"}
        </p>
      </div>
      <div className="flex items-center gap-3">
        <div className="flex min-w-0 flex-1 flex-col gap-[7px]">
          <p className="font-mono text-xs font-medium text-primary">{kicker}</p>
          <p className="text-base leading-tight font-semibold text-foreground">{headline}</p>
          <p className="text-xs text-muted-foreground">{summary}</p>
        </div>
        <div className="flex h-[86px] w-[98px] shrink-0 flex-col gap-2.5 rounded-md bg-primary/10 px-3 pt-3.5 pb-3">
          <ImageIcon className="size-6 text-primary" />
          <p className="text-xs text-foreground">{tileLabel ?? KIND_LABEL[kind]}</p>
        </div>
      </div>
      <div className="h-[3px] w-[90px] rounded-[3px] bg-primary" />
    </div>
  );
}

export type PreviewFrameProps = {
  address?: string;
  children?: ReactNode;
  className?: string;
  device?: "desktop" | "phone";
  footerNote?: string;
  mode?: "draft" | "live";
  onOpenPreview?: () => void;
  title?: string;
};

/** Browser / device shell. Pass a live preview as children; never a flattened screenshot. */
export function PreviewFrame({
  address = "mydevstudio.app/your-site",
  children,
  className,
  device = "desktop",
  footerNote = "Preview only · publishing is separate",
  mode = "draft",
  onOpenPreview,
  title,
}: PreviewFrameProps) {
  const phone = device === "phone";
  return (
    <div
      className={cn(
        "flex min-w-0 max-w-full flex-col overflow-hidden rounded-md border border-border bg-card",
        phone ? "w-[380px]" : "w-full",
        className,
      )}
      data-device={device}
      data-mode={mode}
      data-slot="preview-frame"
    >
      <div className="flex h-[42px] items-center justify-between gap-2 bg-muted px-3.5">
        <span aria-hidden className="flex gap-1">
          <span className="size-[7px] rounded-full bg-primary" />
          <span className="size-[7px] rounded-full bg-primary/70" />
          <span className="size-[7px] rounded-full bg-primary/40" />
        </span>
        <p className="min-w-0 truncate font-mono text-xs font-medium text-muted-foreground">
          {address}
        </p>
        <Badge variant="outline">{mode === "draft" ? "Private draft" : "Live"}</Badge>
      </div>
      <div
        className={cn(
          "flex items-center justify-center overflow-hidden bg-muted px-7 py-5",
          phone ? "min-h-[340px] px-4" : "min-h-[340px]",
        )}
      >
        <div className="flex w-full flex-col gap-4 rounded-md border border-border bg-card px-3.5 pt-3.5 pb-4">
          <p className="text-sm leading-tight font-semibold text-foreground">
            {title ?? (phone ? "Phone preview" : "Desktop preview")}
          </p>
          {children ?? <PreviewThumbnail className="w-full" />}
        </div>
      </div>
      <div className="flex items-center justify-between gap-2 px-3.5 py-2.5">
        <p className="text-xs text-muted-foreground">{footerNote}</p>
        {onOpenPreview ? (
          <Button onClick={onOpenPreview} size="sm" variant="outline">
            Open preview
          </Button>
        ) : null}
      </div>
    </div>
  );
}
