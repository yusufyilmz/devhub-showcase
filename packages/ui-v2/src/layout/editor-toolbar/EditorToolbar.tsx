import { cn } from "cn";

import { Button } from "../../actions/button";
import { Tag } from "../../feedback/tag";
import { barSurfaceClass } from "../header/surface";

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
  { canSave: boolean; label: string; tag: "danger" | "info" | "neutral" | "success" }
> = {
  draft: { canSave: true, label: "Draft", tag: "neutral" },
  failed: { canSave: true, label: "Failed", tag: "danger" },
  saved: { canSave: false, label: "Saved", tag: "success" },
  saving: { canSave: false, label: "Saving", tag: "info" },
  stale: { canSave: false, label: "Stale", tag: "danger" },
  unsaved: { canSave: true, label: "Unsaved", tag: "neutral" },
};

export type EditorToolbarProps = {
  className?: string;
  /** Name of the page being edited. Long names wrap. */
  pageName: string;
  /** Save state. Default: `draft`. Failed and stale states show as danger. */
  status?: EditorSaveStatus;
  /** `auto` switches to a row when the toolbar is wide enough. Default: `auto`. */
  size?: EditorToolbarSize;
  /** Shows the page navigation row. Default: true. */
  showPages?: boolean;
  onHome?: () => void;
  onMenu?: () => void;
  onAddPage?: () => void;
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
  onHome,
  onMenu,
  onAddPage,
  onPreview,
  onSave,
}: EditorToolbarProps) {
  const phase = saveStatus[status];
  const row =
    size === "wide"
      ? "flex-row flex-wrap items-center justify-between"
      : size === "auto"
        ? "@min-[700px]:flex-row @min-[700px]:flex-wrap @min-[700px]:items-center @min-[700px]:justify-between"
        : undefined;

  return (
    <div
      className={cn("@container p-sm", barSurfaceClass, className)}
      data-size={size}
      data-slot="editor-toolbar"
      data-status={status}
    >
      <div className={cn("flex min-w-0 flex-col gap-sm", row)}>
        <div
          className={cn(
            "flex min-w-0 items-center justify-between gap-sm",
            // Wraps the controls below instead of squeezing the page name on a phone.
            size === "wide" && "min-w-40",
            size === "auto" && "@min-[700px]:min-w-40",
          )}
        >
          <span className="min-w-0 text-sm font-semibold wrap-anywhere">{pageName}</span>
          <span role="status">
            <Tag label={phase.label} variant={phase.tag} />
          </span>
        </div>
        {showPages ? (
          <nav aria-label="Pages" className="flex shrink-0 gap-1">
            <Button
              aria-current="page"
              className="flex-1 bg-primary/12 text-primary hover:bg-primary/12 hover:text-primary"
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
        <div className="flex shrink-0 gap-2">
          <Button className="flex-1" disabled={!onPreview} onClick={onPreview} variant="outline">
            Preview
          </Button>
          <Button className="flex-1" disabled={!phase.canSave || !onSave} onClick={onSave}>
            {status === "failed" ? "Retry save" : "Save page"}
          </Button>
        </div>
      </div>
    </div>
  );
}
