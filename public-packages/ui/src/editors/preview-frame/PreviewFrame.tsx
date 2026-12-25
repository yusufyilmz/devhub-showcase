import type { ReactNode } from "react";

import { Button } from "../../actions/button";
import { Badge } from "../../feedback/badge";
import { cn } from "../../styles/cn";
import { Typography } from "../../typography/typography";

export type PreviewFrameProps = {
  address: string;
  children?: ReactNode;
  device?: "desktop" | "phone";
  mode?: "draft" | "live";
  title?: string;
  footerNote?: string;
  onOpenPreview?: () => void;
  className?: string;
};

/** Frame draft or live content at desktop or phone width. */
export function PreviewFrame({
  address,
  children,
  device = "desktop",
  mode = "draft",
  title,
  footerNote,
  onOpenPreview,
  className,
}: PreviewFrameProps) {
  return (
    <div
      className={cn(
        "grid w-full min-w-0 overflow-hidden rounded-lg border border-border bg-card text-card-foreground shadow-lg",
        device === "phone" && "mx-auto max-w-[380px]",
        className,
      )}
      data-device={device}
      data-mode={mode}
      data-slot="preview-frame"
    >
      <div className="flex min-w-0 flex-wrap items-center justify-between gap-xs border-b border-border bg-muted px-sm py-xs">
        <span aria-hidden="true" className="flex shrink-0 gap-1">
          <span className="size-1.5 rounded-full bg-primary" />
          <span className="size-1.5 rounded-full bg-primary/70" />
          <span className="size-1.5 rounded-full bg-primary/40" />
        </span>
        <span className="min-w-0 flex-1 text-xs text-muted-foreground wrap-anywhere">
          {address}
        </span>
        <Badge variant={mode === "draft" ? "outline" : "secondary"}>
          {mode === "draft" ? "Private draft" : "Live"}
        </Badge>
      </div>
      <div className="@container grid min-w-0 content-start gap-sm bg-background p-sm">
        {title && <div className="text-sm font-semibold wrap-anywhere">{title}</div>}
        {children}
      </div>
      {(footerNote || onOpenPreview) && (
        <footer className="flex flex-wrap items-center justify-between gap-s border-t border-border p-sm">
          {footerNote && (
            <Typography as="p" className="text-xs text-muted-foreground" variant="inherit">
              {footerNote}
            </Typography>
          )}
          {onOpenPreview && (
            <Button onClick={onOpenPreview} size="sm" type="button" variant="outline">
              Open preview
            </Button>
          )}
        </footer>
      )}
    </div>
  );
}
