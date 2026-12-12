"use client";

import { type ComponentProps, type CSSProperties, type ReactNode, useId, useState } from "react";

import { cn } from "cn";
import { Folder, RotateCcw } from "lucide-react";

import { IconButton } from "../../actions/icon-button";

export type FolderStackDirection = "vertical" | "horizontal";

export type FolderStackEntry = {
  id: string;
  title: string;
  metadata?: string;
  content: ReactNode;
};

export type FolderStackProps = Omit<ComponentProps<"div">, "children"> & {
  entries: readonly FolderStackEntry[];
  /** Accessible name for the list of folders. */
  label: string;
  /** Label for the button that restores the original order. */
  resetLabel: string;
  direction?: FolderStackDirection;
  /** Plays a one-time entrance when the theme allows motion. */
  animateIn?: boolean;
};

const tabHeight = "3.25rem";

/**
 * Folder tabs. Choosing one brings it to the front and reveals its sheet; the reset button
 * restores the original order. Vertical stacks overlap, horizontal tabs sit in a row.
 */
export function FolderStack({
  entries,
  animateIn = false,
  label,
  resetLabel,
  direction = "vertical",
  className,
  ...props
}: FolderStackProps) {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const listId = useId();
  const panelId = useId();
  const selectedIndex = entries.findIndex(({ id }) => id === selectedId);
  const activeIndex = Math.max(0, selectedIndex);

  if (entries.length === 0) return null;

  const frontSlot = entries.length - 1;
  const stackTop = `calc((${entries.length} - 1) * (${tabHeight} - 1px) + ${tabHeight})`;

  return (
    <div
      className={cn("grid min-w-0 gap-(--spacing-sm)", animateIn && "motion-reveal", className)}
      data-direction={direction}
      data-slot="folder-stack"
      {...props}
    >
      {entries.length > 1 && (
        <div className="flex justify-end">
          <IconButton
            aria-controls={listId}
            aria-label={resetLabel}
            onClick={() => setSelectedId(null)}
            size="sm"
            title={resetLabel}
            variant="ghost"
          >
            <RotateCcw aria-hidden="true" />
          </IconButton>
        </div>
      )}
      {direction === "vertical" ? (
        <ol
          aria-label={label}
          className="relative isolate grid grid-cols-[minmax(0,1fr)]"
          id={listId}
          style={{ "--folder-stack-top": stackTop } as CSSProperties}
        >
          {entries.map((entry, index) => {
            const active = index === activeIndex;
            let slot = frontSlot - index;
            // Move the chosen folder to the front while keeping keyboard order stable.
            if (active) slot = frontSlot;
            else if (index < activeIndex) slot -= 1;

            return (
              <FolderStackItem
                active={active}
                direction="vertical"
                entry={entry}
                index={slot}
                key={entry.id}
                layer={active ? entries.length + 1 : index + 1}
                onActivate={() => setSelectedId(entry.id)}
              />
            );
          })}
        </ol>
      ) : (
        <div className="grid min-w-0">
          <ol
            aria-label={label}
            className="grid auto-cols-fr grid-flow-col gap-(--spacing-xs)"
            id={listId}
          >
            {entries.map((entry, index) => (
              <FolderStackItem
                active={index === activeIndex}
                direction="horizontal"
                entry={entry}
                index={index}
                key={entry.id}
                layer={1}
                onActivate={() => setSelectedId(entry.id)}
                panelId={panelId}
              />
            ))}
          </ol>
          <div
            className="rounded-xl border border-border bg-card p-(--spacing-md) shadow-sm"
            id={panelId}
          >
            {entries[activeIndex]?.content}
          </div>
        </div>
      )}
    </div>
  );
}

export type FolderStackItemProps = {
  active: boolean;
  direction: FolderStackDirection;
  entry: FolderStackEntry;
  /** Position in the stack, counted from the top. */
  index: number;
  layer?: number;
  onActivate?: () => void;
  /** Id of the panel this tab controls when the panel is shared, as in the horizontal layout. */
  panelId?: string;
};

/** One folder tab. In the vertical stack the active folder also shows its sheet. */
export function FolderStackItem({
  active,
  direction,
  entry,
  index,
  layer = 1,
  onActivate,
  panelId,
}: FolderStackItemProps) {
  const sheetId = useId();
  const tabId = useId();
  const vertical = direction === "vertical";

  return (
    <li
      className={cn(
        "min-w-0",
        vertical && "pointer-events-none col-start-1 row-start-1 relative",
        // The chosen tab sits over the sheet's top border so the two read as one folder.
        !vertical && "relative flex",
        !vertical && active && "z-10 -mb-px",
      )}
      data-active={active}
      data-direction={direction}
      style={vertical ? { zIndex: layer } : undefined}
    >
      <div
        className={cn(
          "pointer-events-auto",
          vertical
            ? "absolute right-0 left-0 h-(--folder-tab-height) transition-[top,left,right] duration-[calc(var(--transition-medium)*var(--motion-scale,1))] ease-(--ease-in-out)"
            : "flex w-full min-w-0",
          vertical && !active && "right-2.5 left-2.5",
        )}
        style={
          vertical
            ? ({
                "--folder-tab-height": tabHeight,
                top: `calc(${index} * (${tabHeight} - 1px))`,
              } as CSSProperties)
            : undefined
        }
      >
        <button
          aria-controls={panelId ?? sheetId}
          aria-expanded={active}
          className={cn(
            "flex h-full w-full items-center gap-(--spacing-sm) rounded-t-xl border px-(--spacing-md) text-left text-foreground outline-none transition-colors motion-duration-fast focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
            active ? "border-border bg-card shadow-sm" : "border-border bg-muted hover:bg-card",
            !vertical && active && "border-b-card shadow-none",
            vertical &&
              active &&
              "relative before:absolute before:inset-y-3 before:start-0 before:w-1 before:rounded-full before:bg-primary",
            !vertical && "h-auto min-h-12 px-(--spacing-md) py-(--spacing-xs)",
          )}
          id={tabId}
          onClick={onActivate}
          type="button"
        >
          <span
            aria-hidden="true"
            className={cn(
              "grid size-7 shrink-0 place-items-center rounded-md",
              active ? "bg-primary text-primary-foreground" : "bg-background text-muted-foreground",
            )}
          >
            <Folder className="size-4" />
          </span>
          <span className="flex min-w-0 flex-1 flex-col">
            <span className="truncate text-sm font-medium">{entry.title}</span>
            {entry.metadata && (
              <span className="truncate text-xs text-muted-foreground">{entry.metadata}</span>
            )}
          </span>
        </button>
      </div>
      {vertical && (
        <div
          className="pointer-events-auto rounded-b-xl border border-t-0 border-border bg-card p-(--spacing-md) shadow-sm"
          hidden={!active}
          id={sheetId}
          style={{ marginTop: "var(--folder-stack-top)" }}
        >
          {active && (
            <>
              <div className="mb-(--spacing-sm) flex flex-wrap items-baseline justify-between gap-(--spacing-xs) border-b border-border pb-(--spacing-sm)">
                <p className="font-semibold text-card-foreground">{entry.title}</p>
                {entry.metadata && (
                  <p className="text-xs text-muted-foreground">{entry.metadata}</p>
                )}
              </div>
              {entry.content}
            </>
          )}
        </div>
      )}
    </li>
  );
}
