"use client";

import type { ReactNode } from "react";

import { cn } from "cn";
import { CalendarDays, ChevronRight } from "lucide-react";

import { Button } from "../../actions/button";
import { Checkbox } from "../../forms/checkbox/checkbox";

export type AgendaEntryState = "pending" | "completed" | "read-only" | "busy" | "skipped";

export type AgendaEntryProps = {
  className?: string;
  detail?: string;
  icon?: ReactNode;
  onOpen?: () => void;
  onToggleComplete?: (completed: boolean) => void;
  showCompletion?: boolean;
  state?: AgendaEntryState;
  time: string;
  title: string;
};

const STATE_NOTE: Partial<Record<AgendaEntryState, string>> = {
  busy: "Saving…",
  "read-only": "Read only",
  skipped: "Skipped",
};

/** Agenda item with separate completion and open-details actions. */
export function AgendaEntry({
  className,
  detail,
  icon,
  onOpen,
  onToggleComplete,
  showCompletion = true,
  state = "pending",
  time,
  title,
}: AgendaEntryProps) {
  const note = STATE_NOTE[state];
  const locked = state === "busy" || state === "read-only";
  return (
    <div
      className={cn(
        "flex min-h-[76px] items-center gap-(--spacing-s) rounded-lg px-1 focus-within:ring-[3px] focus-within:ring-ring/50",
        state === "skipped" && "opacity-70",
        className,
      )}
      data-slot="planning-agenda-entry"
      data-state={state}
    >
      <p className="w-14 shrink-0 text-xs text-muted-foreground">{time}</p>
      <span className="flex size-8 shrink-0 items-center justify-center rounded-xl bg-muted text-primary">
        {icon ?? <CalendarDays className="size-[17px]" />}
      </span>
      <div className="flex min-w-0 flex-1 flex-col gap-(--spacing-xs)">
        <p
          className={cn(
            "text-sm leading-5 font-medium text-foreground",
            (state === "completed" || state === "skipped") && "line-through",
          )}
        >
          {title}
        </p>
        {detail ? <p className="text-xs text-muted-foreground">{detail}</p> : null}
        {note ? <p className="text-xs text-muted-foreground">{note}</p> : null}
      </div>
      {showCompletion ? (
        <span className="flex h-11 w-10 shrink-0 items-center justify-center">
          <Checkbox
            aria-label={`Complete ${title}`}
            checked={state === "completed"}
            disabled={locked}
            onCheckedChange={(value) => onToggleComplete?.(value === true)}
          />
        </span>
      ) : null}
      <Button
        aria-label={`Open ${title}`}
        className="size-11 shrink-0"
        onClick={onOpen}
        size="icon"
        variant="ghost"
      >
        <ChevronRight />
      </Button>
    </div>
  );
}
