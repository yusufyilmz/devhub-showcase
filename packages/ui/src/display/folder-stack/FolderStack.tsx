"use client";

import "./folder-stack.css";

import type { CSSProperties } from "react";
import { useId, useState } from "react";

import { RotateCcw } from "lucide-react";

import { IconButton } from "../../buttons/icon-button";
import { StudioButton } from "../../buttons/studio-button";
import type { FolderStackDirection, FolderStackEntry, FolderStackProps } from "./types";

export function FolderStack({
  direction = "vertical",
  entries,
  label,
  resetLabel,
}: FolderStackProps) {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const listId = useId();
  const activeIndex = Math.max(
    0,
    entries.findIndex(({ id }) => id === selectedId),
  );

  if (entries.length === 0) return null;
  const frontSlot = entries.length - 1;

  return (
    <div>
      {entries.length > 1 && (
        <div className="folder-stack-actions">
          <IconButton
            aria-controls={listId}
            aria-label={resetLabel}
            onClick={() => setSelectedId(null)}
            size="sm"
            title={resetLabel}
            variant="ghost"
          >
            <RotateCcw aria-hidden="true" size={16} />
          </IconButton>
        </div>
      )}
      <ol
        aria-label={label}
        className="folder-stack"
        data-direction={direction}
        id={listId}
        style={{ "--folder-count": entries.length } as CSSProperties}
      >
        {entries.map((entry, index) => {
          const active = index === activeIndex;
          let slot = frontSlot - index;
          // Move the chosen folder to the front while keeping keyboard order stable.
          if (direction === "vertical") {
            if (active) slot = frontSlot;
            else if (index < activeIndex) slot -= 1;
          }

          return (
            <FolderStackItem
              active={active}
              direction={direction}
              entry={entry}
              index={slot}
              key={entry.id}
              onActivate={() => setSelectedId(entry.id)}
              total={entries.length}
            />
          );
        })}
      </ol>
    </div>
  );
}

export function FolderStackItem({
  active,
  direction,
  entry,
  index,
  onActivate,
  total,
}: {
  active: boolean;
  direction: FolderStackDirection;
  entry: FolderStackEntry;
  index: number;
  onActivate?: () => void;
  total: number;
}) {
  const detailsId = useId();
  const label = entry.metadata ? `${entry.title} - ${entry.metadata}` : entry.title;

  return (
    <li
      className="folder-stack-item"
      data-active={active}
      data-direction={direction}
      style={
        {
          "--folder-index": index,
          "--folder-layer": active ? total + 1 : index + 1,
        } as CSSProperties
      }
    >
      <article>
        <h3 className="folder-stack-item-tab">
          <StudioButton
            aria-controls={detailsId}
            aria-expanded={active}
            aria-label={label}
            onClick={onActivate}
            title={label}
            type="button"
            variant="unstyled"
          >
            <span className="folder-stack-item-tab-name">{entry.title}</span>
            {entry.metadata && <span className="folder-stack-item-tab-date">{entry.metadata}</span>}
          </StudioButton>
        </h3>
        <div className="folder-stack-item-sheet" hidden={!active} id={detailsId}>
          {active ? entry.content : null}
        </div>
      </article>
    </li>
  );
}
