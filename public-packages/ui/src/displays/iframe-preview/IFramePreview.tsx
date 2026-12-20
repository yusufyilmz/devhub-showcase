"use client";

import { type CSSProperties, type ReactNode, useCallback, useId, useState } from "react";

import { CircleAlert, ExternalLink } from "lucide-react";

import { buttonVariants } from "../../actions/button";
import { Spinner } from "../../feedback/spinner";
import { Label } from "../../forms/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../forms/select";
import { cn } from "../../styles/cn";
import { Typography } from "../../typography/typography";

export type IFramePreviewProps = {
  url: string;
  /** Initial zoom, from 0.25 to 1. Other zoom levels are offered alongside it. */
  scale?: number;
  /** Shown instead of the preview when the URL is not a web or same-site address. */
  invalidMessage?: string;
  className?: string;
};

const safeUrl = /^(https?:\/\/|\/(?![/\\])|about:blank$)/i;

/** A sandboxed, scalable preview of a website, with a link to open it in a new tab. */
export function IFramePreview({
  url,
  scale = 1,
  invalidMessage = "Enter a website URL to preview it.",
  className,
}: IFramePreviewProps) {
  if (!safeUrl.test(url)) {
    return (
      <Typography
        as="p"
        className={cn("text-sm text-muted-foreground", className)}
        data-slot="iframe-preview"
        variant="inherit"
      >
        {invalidMessage}
      </Typography>
    );
  }

  const initialScale = Number.isFinite(scale) ? Math.min(1, Math.max(0.25, scale)) : 1;
  return (
    <IFrameContent
      className={className}
      key={`${url}:${initialScale}`}
      scale={initialScale}
      url={url}
    />
  );
}

function IFrameContent({
  url,
  scale,
  className,
}: Required<Pick<IFramePreviewProps, "url" | "scale">> & { className?: string }) {
  const [zoom, setZoom] = useState(scale);
  const [status, setStatus] = useState<"loading" | "ready" | "error">("loading");
  const attachFrame = useCallback((frame: HTMLIFrameElement | null) => {
    if (!frame) return;
    // React does not listen for non-bubbling error events on iframes.
    const handleError = () => setStatus("error");
    frame.addEventListener("error", handleError);
    return () => frame.removeEventListener("error", handleError);
  }, []);
  const frameStyle: CSSProperties = {
    height: `${100 / zoom}%`,
    transform: `scale(${zoom})`,
    width: `${100 / zoom}%`,
  };

  return (
    <IFramePreviewSurface
      className={className}
      onZoomChange={setZoom}
      scale={scale}
      status={status}
      url={url}
      zoom={zoom}
    >
      {status !== "error" && (
        <iframe
          aria-hidden={status === "loading"}
          className="pointer-events-none block origin-top-left border-0"
          onLoad={() => setStatus("ready")}
          ref={attachFrame}
          sandbox="allow-scripts"
          src={url}
          style={frameStyle}
          tabIndex={-1}
          title="Website preview"
        />
      )}
    </IFramePreviewSurface>
  );
}

export function IFramePreviewSurface({
  children,
  className,
  onZoomChange,
  scale = 1,
  status,
  url,
  zoom,
}: {
  children?: ReactNode;
  className?: string;
  onZoomChange: (zoom: number) => void;
  scale?: number;
  status: "loading" | "ready" | "error";
  url: string;
  zoom: number;
}) {
  const selectId = useId();
  const levels = [...new Set([0.5, 0.75, 1, scale])].sort((a, b) => a - b);

  return (
    <div
      className={cn(
        "overflow-hidden rounded-2xl border border-border bg-card shadow-lg",
        className,
      )}
      data-slot="iframe-preview"
      data-state={status}
    >
      <div className="flex flex-wrap items-center justify-between gap-sm border-b border-border p-s">
        <div className="flex items-center gap-xs text-sm text-muted-foreground">
          <Label htmlFor={selectId} unstyled>
            Zoom
          </Label>
          <Select onValueChange={(value) => onZoomChange(Number(value))} value={String(zoom)}>
            <SelectTrigger className="text-foreground" id={selectId}>
              <SelectValue />
            </SelectTrigger>
            <SelectContent aria-label="Zoom">
              {levels.map((level) => (
                <SelectItem key={level} value={String(level)}>
                  {Math.round(level * 100)}%
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <a
          className={buttonVariants({ size: "default", variant: "outline" })}
          href={url}
          rel="noopener noreferrer"
          target="_blank"
        >
          Open website preview
          <ExternalLink aria-hidden="true" />
        </a>
      </div>
      <div className="relative h-[clamp(240px,52vh,500px)] overflow-hidden bg-muted">
        {children}
        <div
          className={cn(
            "pointer-events-none absolute inset-0 grid place-content-center justify-items-center gap-xs p-md text-center text-sm text-muted-foreground",
            status === "loading" && "bg-muted",
          )}
          role="status"
        >
          {status === "loading" && (
            <>
              <span aria-hidden="true" className="text-primary">
                <Spinner />
              </span>
              <span>Loading website…</span>
            </>
          )}
          {status === "error" && (
            <>
              <CircleAlert aria-hidden="true" className="size-5 text-destructive-text" />
              <span className="max-w-64">
                Unable to load this preview. Open the website to view it.
              </span>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
