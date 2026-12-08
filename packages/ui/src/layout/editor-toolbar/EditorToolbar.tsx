"use client";

import { cn } from "cn";

import { Button } from "../../actions/button";
import { Badge } from "../../core/badge";

const saveStatuses = {
  draft: { canSave: true, critical: false, label: "Draft" },
  failed: { canSave: true, critical: true, label: "Failed" },
  saved: { canSave: false, critical: false, label: "Saved" },
  saving: { canSave: false, critical: false, label: "Saving" },
  stale: { canSave: false, critical: true, label: "Stale" },
  unsaved: { canSave: true, critical: false, label: "Unsaved" },
};

export type EditorSaveStatus = keyof typeof saveStatuses;
export type EditorToolbarProps = {
  className?: string;
  onAddPage?: () => void;
  onHome?: () => void;
  onMenu?: () => void;
  onPreview?: () => void;
  onSave?: () => void;
  pageName: string;
  showPages?: boolean;
  size?: "auto" | "compact" | "wide";
  status?: EditorSaveStatus;
};

export function EditorToolbar({
  className,
  onAddPage,
  onHome,
  onMenu,
  onPreview,
  onSave,
  pageName,
  showPages = true,
  size = "auto",
  status = "draft",
}: EditorToolbarProps) {
  const phase = saveStatuses[status];
  const wide = size === "wide" && "flex-row items-center justify-between";
  const responsive =
    size === "auto" &&
    "@min-[700px]:flex-row @min-[700px]:items-center @min-[700px]:justify-between";
  return (
    <header
      className={cn("@container rounded-lg border border-border bg-card p-sm", className)}
      data-size={size}
      data-slot="editor-toolbar"
    >
      <div className={cn("flex min-w-0 flex-col gap-sm", wide, responsive)}>
        <div className="flex min-w-0 items-center justify-between gap-sm">
          <span className="font-semibold text-sm wrap-anywhere">{pageName}</span>
          <span role="status">
            <Badge
              className={
                phase.critical
                  ? "bg-[rgb(var(--clr-platform-light-destructive-rgb))] dark:bg-[rgb(var(--clr-platform-light-destructive-rgb))]"
                  : undefined
              }
              variant={phase.critical ? "destructive" : "secondary"}
            >
              {phase.label}
            </Badge>
          </span>
        </div>
        {showPages ? (
          <div className="flex shrink-0 gap-1">
            <Button
              aria-current="page"
              className="flex-1 border-b-2 border-b-primary"
              disabled={!onHome}
              onClick={onHome}
              type="button"
              variant="outline"
            >
              Home
            </Button>
            <Button
              className="flex-1"
              disabled={!onMenu}
              onClick={onMenu}
              type="button"
              variant="ghost"
            >
              Menu
            </Button>
            <Button
              className="flex-1"
              disabled={!onAddPage}
              onClick={onAddPage}
              type="button"
              variant="ghost"
            >
              Add page
            </Button>
          </div>
        ) : null}
        <div className="flex shrink-0 gap-2">
          <Button
            className="flex-1"
            disabled={!onPreview}
            onClick={onPreview}
            type="button"
            variant="outline"
          >
            Preview
          </Button>
          <Button
            className="flex-1"
            disabled={!phase.canSave || !onSave}
            onClick={onSave}
            type="button"
          >
            {status === "failed" ? "Retry save" : "Save page"}
          </Button>
        </div>
      </div>
    </header>
  );
}
