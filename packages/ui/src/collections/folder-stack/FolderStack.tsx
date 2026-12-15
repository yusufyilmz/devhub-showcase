"use client";

import { type ComponentProps, type CSSProperties, type ReactNode, useId, useState } from "react";

import { Folder, RotateCcw } from "lucide-react";

import { cn } from "@shared/theme/cn";

import { Button } from "../../actions/button";
import { Typography } from "../../typography/typography";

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

const tabHeight = "4rem";
const tabStep = "calc(var(--folder-tab-height) - var(--spacing-sm))";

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
  const stackTop = `calc(${frontSlot} * ${tabStep} + var(--folder-tab-height))`;

  return (
    <div
      className={cn("grid min-w-0", animateIn && "motion-reveal", className)}
      data-direction={direction}
      data-slot="folder-stack"
      {...props}
    >
      {entries.length > 1 && (
        <div className="flex h-10 items-center justify-end">
          <Button
            aria-controls={listId}
            aria-label={resetLabel}
            className="size-8 rounded-full bg-card shadow-sm"
            onClick={() => setSelectedId(null)}
            presentation="icon"
            size="sm"
            title={resetLabel}
            variant="ghost"
          >
            <RotateCcw aria-hidden="true" />
          </Button>
        </div>
      )}
      {direction === "vertical" ? (
        <ol
          aria-label={label}
          className="relative isolate grid grid-cols-[minmax(0,1fr)]"
          id={listId}
          style={
            { "--folder-stack-top": stackTop, "--folder-tab-height": tabHeight } as CSSProperties
          }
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
                depth={frontSlot - slot}
                direction="vertical"
                entry={entry}
                index={slot}
                key={entry.id}
                layer={slot + 1}
                onActivate={() => setSelectedId(entry.id)}
              />
            );
          })}
        </ol>
      ) : (
        <div className="grid min-w-0">
          <ol aria-label={label} className="grid auto-cols-fr grid-flow-col gap-s" id={listId}>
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
            className="min-h-36 min-w-0 rounded-b-2xl border border-border bg-card p-lg shadow-lg"
            id={panelId}
          >
            {entries[activeIndex] && <FolderSheet entry={entries[activeIndex]} />}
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
  /** Number of folders in front of this one. */
  depth?: number;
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
  depth = active ? 0 : 1,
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
            ? "absolute right-0 left-0 h-(--folder-tab-height) transition-[top,inset-inline] duration-[calc(var(--transition-medium)*var(--motion-scale,1))] ease-(--ease-in-out)"
            : "flex w-full min-w-0",
        )}
        style={
          vertical
            ? ({
                "--folder-tab-height": tabHeight,
                insetInline: `min(20%, calc(${depth} * var(--spacing-s)))`,
                top: `calc(${index} * ${tabStep})`,
              } as CSSProperties)
            : undefined
        }
      >
        <Button
          aria-controls={panelId ?? sheetId}
          aria-expanded={active}
          className={cn(
            "flex h-full w-full items-center gap-sm rounded-t-xl border px-md text-left text-foreground outline-none transition-colors motion-duration-fast focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
            "border-border shadow-md",
            active ? "bg-card" : "bg-muted hover:bg-card",
            !vertical && active && "border-b-card",
            active &&
              "relative before:absolute before:top-1/2 before:-translate-y-1/2 before:h-6 before:start-1 before:w-[3px] before:rounded-full before:bg-primary",
            !vertical && "h-auto min-h-16 px-s sm:px-md py-xs",
          )}
          id={tabId}
          onClick={onActivate}
          type="button"
          unstyled
        >
          <span
            aria-hidden="true"
            className={cn(
              "grid size-8 shrink-0 place-items-center rounded-md",
              active ? "bg-primary text-primary-foreground" : "bg-card text-muted-foreground",
              !vertical && "max-sm:hidden",
            )}
          >
            <Folder className="size-4.5" />
          </span>
          <span className="flex min-w-0 flex-1 flex-col gap-0.5">
            <span className={cn("truncate text-sm", active ? "font-semibold" : "font-medium")}>
              {entry.title}
            </span>
            {entry.metadata && (
              <span className="truncate text-xs text-muted-foreground">{entry.metadata}</span>
            )}
          </span>
        </Button>
      </div>
      {vertical && (
        <div
          className="pointer-events-auto min-h-36 rounded-b-2xl border border-t-0 border-border bg-card p-lg shadow-lg"
          hidden={!active}
          id={sheetId}
          style={{ marginTop: "var(--folder-stack-top)" }}
        >
          {active && <FolderSheet entry={entry} />}
        </div>
      )}
    </li>
  );
}

function FolderSheet({ entry }: { entry: FolderStackEntry }) {
  return (
    <>
      <div className="mb-sm flex flex-wrap items-baseline justify-between gap-xs border-b border-border pb-sm">
        <Typography
          as="p"
          className="text-xl leading-[1.3] font-semibold wrap-anywhere text-card-foreground"
          variant="inherit"
        >
          {entry.title}
        </Typography>
        {entry.metadata && (
          <Typography as="p" className="text-xs text-muted-foreground" variant="inherit">
            {entry.metadata}
          </Typography>
        )}
      </div>
      {entry.content}
    </>
  );
}
