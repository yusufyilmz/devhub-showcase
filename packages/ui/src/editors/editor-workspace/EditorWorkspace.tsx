"use client";

import { type ReactNode, useId } from "react";

import { cn } from "cn";

import { Button } from "../../actions/button";

export type EditorWorkspacePanel = "outline" | "canvas" | "inspector";
export type EditorWorkspaceViewport = "desktop" | "tablet" | "mobile" | "auto";

const panelLabels = { canvas: "Preview", inspector: "Edit", outline: "Sections" } as const;

export type EditorWorkspaceProps = {
  toolbar?: ReactNode;
  outline?: ReactNode;
  canvas?: ReactNode;
  inspector?: ReactNode;
  status?: ReactNode;
  empty?: ReactNode;
  panel: EditorWorkspacePanel;
  onPanelChange?: (panel: EditorWorkspacePanel) => void;
  viewport?: EditorWorkspaceViewport;
  className?: string;
};

export function EditorWorkspace({
  toolbar,
  outline,
  canvas,
  inspector,
  status,
  empty,
  panel,
  onPanelChange,
  viewport = "auto",
  className,
}: EditorWorkspaceProps) {
  const id = useId();
  const responsive = viewport === "auto";
  const wide = viewport === "desktop";
  const areas = [
    { content: outline, key: "outline" },
    { content: canvas, key: "canvas" },
    { content: inspector, key: "inspector" },
  ] as const;
  return (
    <div
      className={cn(
        "@container grid min-w-0 gap-sm rounded-xl border border-border bg-background p-sm text-foreground",
        className,
      )}
      data-slot="editor-workspace"
      data-viewport={viewport}
    >
      {toolbar}
      {!wide && !empty && (
        <nav
          aria-label="Editor panels"
          className={cn("flex flex-wrap gap-xs", responsive && "@min-[64rem]:hidden")}
        >
          {areas.map(({ key, content }) => (
            <Button
              aria-controls={`${id}-${key}`}
              aria-pressed={panel === key}
              disabled={!content || !onPanelChange}
              key={key}
              onClick={() => onPanelChange?.(key)}
              size="sm"
              type="button"
              variant={panel === key ? "default" : "outline"}
            >
              {panelLabels[key]}
            </Button>
          ))}
        </nav>
      )}
      {empty ?? (
        <div
          className={cn(
            "grid min-w-0 gap-sm",
            wide && "grid-cols-[minmax(0,1fr)_minmax(0,2fr)_minmax(0,1fr)]",
            responsive && "@min-[64rem]:grid-cols-[minmax(0,1fr)_minmax(0,2fr)_minmax(0,1fr)]",
          )}
        >
          {areas.map(({ key, content }) => (
            <div
              className={cn(
                "min-w-0",
                !wide && panel !== key && "hidden",
                responsive && "@min-[64rem]:block",
              )}
              id={`${id}-${key}`}
              key={key}
            >
              {content}
            </div>
          ))}
        </div>
      )}
      {status && (
        <div className="text-sm text-muted-foreground" role="status">
          {status}
        </div>
      )}
    </div>
  );
}
