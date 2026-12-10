"use client";

import { type CSSProperties, useId, useState } from "react";

import { cn } from "cn";
import { ExternalLink } from "lucide-react";

import { buttonVariants } from "../../actions/button";
import { Spinner } from "../../feedback/spinner";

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
      <p className={cn("text-sm text-muted-foreground", className)} data-slot="iframe-preview">
        {invalidMessage}
      </p>
    );
  }

  const initialScale = Number.isFinite(scale) ? Math.min(1, Math.max(0.25, scale)) : 1;
  return (
    <PreviewFrame
      className={className}
      key={`${url}:${initialScale}`}
      scale={initialScale}
      url={url}
    />
  );
}

function PreviewFrame({
  url,
  scale,
  className,
}: Required<Pick<IFramePreviewProps, "url" | "scale">> & { className?: string }) {
  const selectId = useId();
  const [zoom, setZoom] = useState(scale);
  const [status, setStatus] = useState<"loading" | "ready" | "error">("loading");
  const zoomLevels = [...new Set([0.5, 0.75, 1, scale])].sort((a, b) => a - b);
  const frameStyle: CSSProperties = {
    height: `${100 / zoom}%`,
    transform: `scale(${zoom})`,
    width: `${100 / zoom}%`,
  };

  return (
    <div
      className={cn(
        "overflow-hidden rounded-2xl border border-border bg-card shadow-sm",
        className,
      )}
      data-slot="iframe-preview"
      data-state={status}
    >
      <div className="flex flex-wrap items-center justify-between gap-(--spacing-sm) border-b border-border p-(--spacing-s)">
        <label
          className="flex items-center gap-(--spacing-xs) text-sm text-muted-foreground"
          htmlFor={selectId}
        >
          <span>Zoom</span>
          <select
            className="h-9 rounded-md border border-border bg-card px-(--spacing-sm) text-sm text-foreground outline-none focus-visible:outline-2 focus-visible:outline-ring"
            id={selectId}
            onChange={(event) => setZoom(Number(event.target.value))}
            value={zoom}
          >
            {zoomLevels.map((level) => (
              <option key={level} value={level}>
                {Math.round(level * 100)}%
              </option>
            ))}
          </select>
        </label>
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
      <div
        aria-busy={status === "loading"}
        className="relative h-[clamp(240px,52vh,500px)] overflow-hidden bg-muted"
      >
        {status === "error" ? (
          <p className="absolute inset-0 grid place-items-center p-(--spacing-md) text-center text-sm text-muted-foreground">
            Unable to load this preview. Open the website to view it.
          </p>
        ) : (
          <iframe
            className="pointer-events-none block origin-top-left border-0"
            onError={() => setStatus("error")}
            onLoad={() => setStatus("ready")}
            sandbox="allow-scripts"
            src={url}
            style={frameStyle}
            tabIndex={-1}
            title="Website preview"
          />
        )}
        {status === "loading" && (
          <div className="absolute inset-0 grid place-items-center gap-(--spacing-sm) bg-background/90 p-(--spacing-md) text-center text-sm text-muted-foreground">
            <Spinner label="Loading website" />
            <span>Loading website…</span>
          </div>
        )}
      </div>
    </div>
  );
}
