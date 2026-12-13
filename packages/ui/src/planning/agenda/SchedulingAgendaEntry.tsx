import type { ReactNode } from "react";

import { cn } from "cn";
import { CalendarDays, ChevronRight } from "lucide-react";

import { Button } from "../../actions/button";
import { Checkbox } from "../../forms/checkbox";

export type SchedulingAgendaEntryState =
  | "pending"
  | "completed"
  | "read-only"
  | "busy"
  | "skipped"
  | "focus";

export type SchedulingAgendaEntryProps = {
  time: string;
  title: string;
  detail?: string;
  /** Optional status text such as "Overdue", shown under the details. */
  stateLabel?: string;
  icon?: ReactNode;
  state?: SchedulingAgendaEntryState;
  showCompletion?: boolean;
  showDetail?: boolean;
  onCompletedChange?: (completed: boolean) => void;
  onOpen?: () => void;
  openLabel?: string;
  className?: string;
};

const stateNotes: Partial<Record<SchedulingAgendaEntryState, string>> = {
  busy: "Saving…",
  completed: "Completed",
  "read-only": "Read only",
  skipped: "Skipped",
};

/** One agenda item with a time, details, an optional completion control and an open action. */
export function SchedulingAgendaEntry({
  time,
  title,
  detail,
  stateLabel,
  icon,
  state = "pending",
  showCompletion = true,
  showDetail = true,
  onCompletedChange,
  onOpen,
  openLabel = "Open details",
  className,
}: SchedulingAgendaEntryProps) {
  const completed = state === "completed";
  const note = stateLabel ?? stateNotes[state];
  const completionVisible = showCompletion && state !== "read-only";

  return (
    <div
      className={cn(
        "flex min-h-19 w-full items-center gap-s rounded-lg px-xs",
        state === "focus" && "ring-2 ring-ring",
        className,
      )}
      data-slot="scheduling-agenda-entry"
      data-state={state}
    >
      <span className="w-14 shrink-0 text-xs text-muted-foreground tabular-nums">{time}</span>
      <span
        aria-hidden="true"
        className="flex size-8 shrink-0 items-center justify-center rounded-xl bg-muted text-primary [&_svg]:size-4"
      >
        {icon ?? <CalendarDays />}
      </span>
      <div className="flex min-w-0 flex-1 flex-col gap-0.5">
        <span
          className={cn(
            "truncate text-sm font-medium text-foreground",
            (completed || state === "skipped") && "text-muted-foreground",
          )}
        >
          {title}
        </span>
        {showDetail && detail ? (
          <span className="truncate text-xs text-muted-foreground">{detail}</span>
        ) : null}
        {note ? <span className="text-xs text-muted-foreground">{note}</span> : null}
      </div>
      {completionVisible ? (
        <span className="flex h-11 w-10 shrink-0 items-center justify-center">
          <Checkbox
            aria-label={`Mark ${title} complete`}
            checked={completed}
            disabled={state === "busy"}
            onCheckedChange={(checked) => onCompletedChange?.(checked === true)}
          />
        </span>
      ) : null}
      {onOpen ? (
        <Button
          aria-label={`${openLabel}: ${title}`}
          className="h-11 w-10"
          onClick={onOpen}
          presentation="icon"
          variant="ghost"
        >
          <ChevronRight />
        </Button>
      ) : null}
    </div>
  );
}
