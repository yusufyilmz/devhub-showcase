import type { ReactNode } from "react";

import { EyeOff, Layers, Lock } from "lucide-react";

import { Button } from "../../actions/button";
import { cn } from "../../styles/cn";

export type EditorTreeItemProps = {
  title: string;
  detail?: string;
  icon?: ReactNode;
  selected?: boolean;
  hidden?: boolean;
  locked?: boolean;
  dragging?: boolean;
  /** A host-owned reorder control, with its own keyboard and pointer handlers. */
  handle?: ReactNode;
  onSelect?: () => void;
  action?: { label: string; icon: ReactNode; onClick: () => void; disabled?: boolean };
  className?: string;
};

/** Render a selectable outline row with independent lock, visibility and reorder state. */
export function EditorTreeItem({
  title,
  detail,
  icon,
  selected,
  hidden,
  locked,
  dragging,
  handle,
  onSelect,
  action,
  className,
}: EditorTreeItemProps) {
  const identity = (
    <>
      <span
        aria-hidden="true"
        className={cn(
          "grid size-9 shrink-0 place-items-center rounded-lg bg-muted text-primary [&_svg]:size-4",
          selected && "bg-primary text-primary-foreground",
        )}
      >
        {icon ?? <Layers />}
      </span>
      <span className="grid min-w-0 gap-0.5">
        <span className="text-sm font-semibold wrap-anywhere">{title}</span>
        {detail && <span className="text-xs text-muted-foreground wrap-anywhere">{detail}</span>}
      </span>
    </>
  );
  return (
    <div
      className={cn(
        "flex min-h-15 min-w-0 items-center gap-s rounded-lg border border-border bg-card p-sm text-card-foreground transition-colors motion-duration-fast",
        selected && "border-primary bg-primary/10",
        dragging && "border-primary shadow-lg",
        className,
      )}
      data-dragging={dragging || undefined}
      data-hidden={hidden || undefined}
      data-locked={locked || undefined}
      data-selected={selected || undefined}
      data-slot="editor-tree-item"
    >
      {handle}
      {onSelect ? (
        <Button
          aria-pressed={selected ?? false}
          className={cn(
            "flex min-w-0 flex-1 items-center gap-s rounded-sm text-start focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
          )}
          onClick={onSelect}
          type="button"
          unstyled
        >
          {identity}
        </Button>
      ) : (
        <div
          aria-current={selected || undefined}
          className={"flex min-w-0 flex-1 items-center gap-s"}
        >
          {identity}
        </div>
      )}
      {hidden && (
        <>
          <EyeOff aria-hidden="true" className="size-4 shrink-0 text-muted-foreground" />
          <span className="sr-only">Hidden</span>
        </>
      )}
      {locked && (
        <>
          <Lock aria-hidden="true" className="size-4 shrink-0 text-muted-foreground" />
          <span className="sr-only">Locked</span>
        </>
      )}
      {action && (
        <Button
          aria-label={action.label}
          disabled={action.disabled}
          onClick={action.onClick}
          presentation="icon"
          size="sm"
          variant="ghost"
        >
          {action.icon}
        </Button>
      )}
    </div>
  );
}
