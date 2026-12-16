"use client";

import { type ReactNode, useId, useRef, useState } from "react";

import { ArrowRightLeft, Check, X } from "lucide-react";

import { cn } from "@shared/theme/cn";

import { Button } from "../../actions/button";
import { Textarea } from "../../forms/textarea";
import { MenuItem } from "../../overlays/menu-item";
import { Typography } from "../../typography/typography";
import type { BoardCardProps } from "./BoardCard";
import type { BoardColumnProps } from "./BoardColumn";

type MoveProps = Pick<BoardCardProps, "title" | "state" | "currentColumnId"> &
  Required<Pick<BoardCardProps, "moveTargets" | "onMove">> & { children: ReactNode };

/** Inline disclosure. The host owns the move and destination focus. */
export function BoardMove({
  title,
  state,
  currentColumnId,
  moveTargets,
  onMove,
  children,
}: MoveProps) {
  const [open, setOpen] = useState(state === "move-open");
  const trigger = useRef<HTMLButtonElement>(null);
  const panel = useId();
  function close() {
    setOpen(false);
    trigger.current?.focus();
  }
  return (
    <div className="relative z-10">
      <div className="flex items-center justify-between gap-s">
        {children}
        <Button
          aria-controls={panel}
          aria-expanded={open}
          aria-label={open ? "Close move options" : `Move ${title}`}
          disabled={state === "moving"}
          onClick={() => setOpen(!open)}
          onKeyDown={(event) => {
            if (open && event.key === "Escape") {
              event.stopPropagation();
              close();
            }
          }}
          ref={trigger}
          size="icon-sm"
          title={open ? "Close move options" : "Move card"}
          type="button"
          variant="ghost"
        >
          {open ? <X aria-hidden /> : <ArrowRightLeft aria-hidden />}
        </Button>
      </div>
      <div
        aria-hidden={!open}
        className={cn(
          "grid motion-safe:transition-[grid-template-rows,opacity] motion-duration-fast motion-reduce:transition-none",
          open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
        )}
        id={panel}
        inert={!open}
      >
        <div className="min-h-0 overflow-hidden">
          <fieldset
            aria-label="Move card to"
            className="mt-1.5 flex min-w-0 flex-col gap-xs rounded-lg bg-muted p-s"
            onKeyDown={(event) => {
              if (event.key === "Escape") {
                event.preventDefault();
                event.stopPropagation();
                close();
                return;
              }
              const keys = ["ArrowDown", "ArrowUp", "Home", "End"];
              if (!keys.includes(event.key)) return;
              const items = Array.from(
                event.currentTarget.querySelectorAll<HTMLButtonElement>("button:not(:disabled)"),
              );
              const index = items.indexOf(event.target as HTMLButtonElement);
              const offset = event.key === "ArrowDown" ? 1 : -1;
              const next =
                event.key === "Home"
                  ? 0
                  : event.key === "End"
                    ? items.length - 1
                    : (index + offset + items.length) % items.length;
              event.preventDefault();
              items[next]?.focus();
            }}
          >
            <Typography as="p" color="muted" variant="small" weight="medium">
              Move card to
            </Typography>
            {moveTargets.map((target) => {
              const current = target.id === currentColumnId;
              return (
                <MenuItem
                  className="min-h-8 py-0 hover:bg-background"
                  key={target.id}
                  onClick={() => {
                    close();
                    onMove(target.id);
                  }}
                  state={current ? "disabled" : "default"}
                >
                  {target.title}
                  {current ? " · current list" : ""}
                </MenuItem>
              );
            })}
            <Button className="self-start" onClick={close} size="sm" type="button" variant="ghost">
              Cancel
            </Button>
          </fieldset>
        </div>
      </div>
    </div>
  );
}

function focusTitle(input: HTMLTextAreaElement | null) {
  input?.focus();
}

export function BoardComposer({
  onCreateCard,
  onCancelCreate,
}: Pick<BoardColumnProps, "onCreateCard" | "onCancelCreate">) {
  const [title, setTitle] = useState("");
  return (
    <form
      className="grid gap-s motion-safe:motion-fade"
      onSubmit={(event) => {
        event.preventDefault();
        if (title.trim()) onCreateCard?.(title.trim());
      }}
    >
      <Textarea
        aria-label="Card title"
        className="resize-none"
        onChange={(event) => setTitle(event.target.value)}
        onKeyDown={(event) => {
          if (event.nativeEvent.isComposing) return;
          if (event.key === "Escape" && onCancelCreate) {
            event.preventDefault();
            event.stopPropagation();
            onCancelCreate();
          }
          if (event.key === "Enter" && !event.shiftKey) {
            event.preventDefault();
            event.currentTarget.form?.requestSubmit();
          }
        }}
        placeholder="Enter a card title…"
        ref={focusTitle}
        rows={2}
        value={title}
      />
      <div className="flex flex-wrap gap-s">
        <Button
          aria-label="Add card"
          disabled={!title.trim() || !onCreateCard}
          size="icon-sm"
          type="submit"
        >
          <Check aria-hidden />
        </Button>
        {onCancelCreate && (
          <Button
            aria-label="Cancel"
            onClick={onCancelCreate}
            size="icon-sm"
            type="button"
            variant="ghost"
          >
            <X aria-hidden />
          </Button>
        )}
      </div>
    </form>
  );
}
