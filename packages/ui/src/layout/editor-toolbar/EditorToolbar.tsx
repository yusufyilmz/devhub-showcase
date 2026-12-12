import { Eye } from "lucide-react";

import { Button } from "../../actions/button";
import { Toolbar } from "../../actions/toolbar";
import { Tag } from "../../feedback/tag";
import { cn } from "../../theme/cn";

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

const saveStatus: Record<
  EditorSaveStatus,
  {
    canSave: boolean;
    compactLabel: string;
    label: string;
    tag: "danger" | "info" | "neutral" | "success";
  }
> = {
  draft: { canSave: true, compactLabel: "Draft", label: "Draft", tag: "neutral" },
  failed: { canSave: true, compactLabel: "Save failed", label: "Failed", tag: "danger" },
  saved: { canSave: false, compactLabel: "All changes saved", label: "Saved", tag: "success" },
  saving: { canSave: false, compactLabel: "Saving…", label: "Saving", tag: "info" },
  stale: { canSave: false, compactLabel: "Newer revision", label: "Stale", tag: "danger" },
  unsaved: { canSave: true, compactLabel: "Unsaved changes", label: "Unsaved", tag: "neutral" },
};

const toolbarSizeClasses = {
  auto: {
    document: "items-center justify-between gap-sm @min-[700px]:min-w-40",
    row: "@min-[700px]:flex-row @min-[700px]:flex-wrap @min-[700px]:items-center @min-[700px]:justify-between",
    save: "@min-[700px]:min-w-25",
  },
  compact: { document: "", row: "", save: "w-22" },
  wide: {
    document: "min-w-40 items-center justify-between gap-sm",
    row: "flex-row flex-wrap items-center justify-between",
    save: "min-w-25",
  },
} satisfies Record<EditorToolbarSize, { document: string; row: string; save: string }>;

export type EditorToolbarProps = {
  className?: string;
  /** Name of the page being edited. Long names wrap. */
  pageName: string;
  /** Save state. Default: `draft`. Failed and stale states show as danger. */
  status?: EditorSaveStatus;
  /** `compact` gives the title its own row; `auto` switches to a row when wide enough. */
  size?: EditorToolbarSize;
  /** Shows the page navigation row. Default: true. */
  showPages?: boolean;
  /** Distinguishes the navigation when several toolbars share a page. */
  pagesLabel?: string;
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
  onAddPage,
  onPreview,
  onSave,
}: EditorToolbarProps) {
  const phase = saveStatus[status];
  const compact = size === "compact";
  const retrying = status === "failed";
  const saveLabel = retrying ? "Retry save" : "Save page";
  const classes = toolbarSizeClasses[size];
  const title = <span className="min-w-0 text-sm font-semibold wrap-anywhere">{pageName}</span>;
  const statusTag = (
    <span className="min-w-0" role="status">
      <Tag
        className={compact ? "max-w-full whitespace-normal wrap-anywhere" : undefined}
        label={compact ? phase.compactLabel : phase.label}
        variant={compact && phase.tag !== "danger" ? "neutral" : phase.tag}
      />
    </span>
  );
  const actions = (
    <div className="flex shrink-0 items-center gap-s">
      {compact ? (
        onPreview && (
          <Button aria-label="Preview" onClick={onPreview} size="icon-sm" variant="ghost">
            <Eye aria-hidden="true" />
          </Button>
        )
      ) : (
        <Button className="flex-1" disabled={!onPreview} onClick={onPreview} variant="outline">
          Preview
        </Button>
      )}
      <Button
        aria-label={compact && status !== "saving" ? saveLabel : undefined}
        className={cn("flex-1", classes.save)}
        disabled={!phase.canSave || !onSave}
        onClick={onSave}
      >
        {compact ? compactSaveLabel(status) : saveLabel}
      </Button>
    </div>
  );

  return (
    <Toolbar
      className={cn("@container", className)}
      data-size={size}
      data-slot="editor-toolbar"
      data-status={status}
      layout="stacked"
    >
      <div className={cn("flex min-w-0 flex-col gap-sm", classes.row)}>
        {compact ? (
          <>
            {title}
            <div className="flex min-w-0 flex-wrap items-center justify-between gap-sm">
              {statusTag}
              {actions}
            </div>
          </>
        ) : (
          <div className={cn("flex min-w-0 gap-xs", classes.document)}>
            {title}
            {statusTag}
          </div>
        )}
        {showPages ? (
          <nav aria-label={pagesLabel} className="flex shrink-0 gap-xs">
            <Button
              aria-current="page"
              className="relative flex-1 bg-primary/12 text-primary after:absolute after:inset-x-3 after:bottom-0 after:h-0.5 after:bg-primary hover:bg-primary/12 hover:text-primary"
              disabled={!onHome}
              onClick={onHome}
              size="sm"
              variant="ghost"
            >
              Home
            </Button>
            <Button
              className="flex-1"
              disabled={!onMenu}
              onClick={onMenu}
              size="sm"
              variant="ghost"
            >
              Menu
            </Button>
            <Button
              className="flex-1"
              disabled={!onAddPage}
              onClick={onAddPage}
              size="sm"
              variant="ghost"
            >
              Add page
            </Button>
          </nav>
        ) : null}
        {!compact && actions}
      </div>
    </Toolbar>
  );
}

function compactSaveLabel(status: EditorSaveStatus) {
  switch (status) {
    case "failed":
      return "Retry";
    case "saving":
      return "Saving…";
    default:
      return "Save";
  }
}
