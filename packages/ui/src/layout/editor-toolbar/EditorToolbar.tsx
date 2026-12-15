import {
  CircleCheck,
  CircleX,
  Eye,
  FilePenLine,
  LoaderCircle,
  Pencil,
  Plus,
  RotateCw,
  Save,
  TriangleAlert,
} from "lucide-react";

import { cn } from "@shared/theme/cn";

import { Button } from "../../actions/button";
import { Toolbar } from "../../actions/toolbar";

export const editorSaveStatuses = [
  "draft",
  "unsaved",
  "saving",
  "saved",
  "failed",
  "stale",
] as const;
export type EditorSaveStatus = (typeof editorSaveStatuses)[number];
export type EditorToolbarSize = "auto" | "compact" | "wide";

const saveStatus = {
  draft: { canSave: true, color: "text-muted-foreground", icon: FilePenLine, label: "Draft" },
  failed: { canSave: true, color: "text-destructive-text", icon: CircleX, label: "Save failed" },
  saved: {
    canSave: false,
    color: "text-success-text",
    icon: CircleCheck,
    label: "All changes saved",
  },
  saving: {
    canSave: false,
    color: "text-primary motion-safe:animate-spin",
    icon: LoaderCircle,
    label: "Saving…",
  },
  stale: {
    canSave: false,
    color: "text-destructive-text",
    icon: TriangleAlert,
    label: "Newer revision",
  },
  unsaved: { canSave: true, color: "text-warning-text", icon: Pencil, label: "Unsaved changes" },
};

export type EditorToolbarProps = {
  className?: string;
  /** Name of the document being edited. Long names wrap. */
  pageName: string;
  /** Save state. Default: `draft`. Failed and stale states show as danger. */
  status?: EditorSaveStatus;
  /** `compact` uses smaller controls. */
  size?: EditorToolbarSize;
  /** Shows the page navigation row. Default: true. */
  showPages?: boolean;
  /** Distinguishes the navigation when several toolbars share a page. */
  pagesLabel?: string;
  /** Custom page buttons. Defaults to Home and Menu. */
  pages?: readonly {
    id: string;
    label: string;
    current?: boolean;
    onClick?: () => void;
  }[];
  onHome?: () => void;
  onMenu?: () => void;
  onAddPage?: () => void;
  /** In compact toolbars the icon is shown only when this handler is supplied. */
  onPreview?: () => void;
  onSave?: () => void;
};

/**
 * Page editor header: the page name and save state, page navigation, Preview and Save.
 * Save is off while the page is saved or saving, and reads "Retry save" after a failure.
 */
export function EditorToolbar({
  className,
  pageName,
  status = "draft",
  size = "auto",
  showPages = true,
  pagesLabel = "Pages",
  onHome,
  onMenu,
  pages = [
    { current: true, id: "home", label: "Home", onClick: onHome },
    { id: "menu", label: "Menu", onClick: onMenu },
  ],
  onAddPage,
  onPreview,
  onSave,
}: EditorToolbarProps) {
  const phase = saveStatus[status];
  const compact = size === "compact";
  const saving = status === "saving";
  const saveLabel =
    status === "failed" ? "Retry save" : compact && saving ? "Saving…" : "Save page";
  const StatusIcon = phase.icon;
  const SaveIcon = status === "failed" ? RotateCw : Save;
  const iconSize = compact ? "icon-sm" : "icon";

  return (
    <Toolbar
      className={className}
      data-size={size}
      data-slot="editor-toolbar"
      data-status={status}
      layout="stacked"
    >
      <div className="flex min-w-0 flex-wrap items-center justify-between gap-s">
        <div
          className={cn(
            "flex min-w-0 flex-1 items-center gap-s",
            size === "wide" ? "min-w-40" : "basis-28",
          )}
        >
          <span className="min-w-0 text-sm font-semibold wrap-anywhere">{pageName}</span>
          <span className="inline-flex shrink-0" role="status" title={phase.label}>
            <StatusIcon aria-hidden="true" className={cn("size-4", phase.color)} />
            <span className="sr-only">{phase.label}</span>
          </span>
        </div>
        <div className="ms-auto flex items-center gap-s">
          {showPages && (
            <Button
              aria-label="Add page"
              disabled={!onAddPage}
              onClick={onAddPage}
              size={iconSize}
              title="Add page"
              variant="outline"
            >
              <Plus aria-hidden="true" />
            </Button>
          )}
          <Button
            aria-label={saveLabel}
            disabled={!phase.canSave || !onSave}
            onClick={onSave}
            size={iconSize}
            title={saveLabel}
          >
            <SaveIcon aria-hidden="true" />
          </Button>
          {(!compact || onPreview) && (
            <Button
              aria-label="Preview"
              disabled={!onPreview}
              onClick={onPreview}
              size={iconSize}
              title="Preview"
              variant="outline"
            >
              <Eye aria-hidden="true" />
            </Button>
          )}
        </div>
      </div>
      {showPages && pages.length > 0 && (
        <nav aria-label={pagesLabel} className="flex flex-wrap justify-center gap-xs">
          {pages.map((page) => (
            <Button
              aria-current={page.current ? "page" : undefined}
              className={cn(
                "max-w-full",
                page.current &&
                  "relative bg-primary/12 text-primary after:absolute after:inset-x-3 after:bottom-0 after:h-0.5 after:bg-primary hover:bg-primary/12 hover:text-primary",
              )}
              disabled={!page.onClick}
              key={page.id}
              onClick={page.onClick}
              size="sm"
              variant="ghost"
            >
              <span className="truncate">{page.label}</span>
            </Button>
          ))}
        </nav>
      )}
    </Toolbar>
  );
}
