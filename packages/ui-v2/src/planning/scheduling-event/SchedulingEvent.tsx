import { cn } from "cn";

export type SchedulingEventPresentation = "chip" | "block";
export type SchedulingEventState = "default" | "focus";

export type SchedulingEventProps = {
  title: string;
  /** Time range, such as "09:00–10:00". Shown only in the block presentation. */
  time?: string;
  /** Secondary text, such as a project name. Shown only in the block presentation. */
  context?: string;
  presentation?: SchedulingEventPresentation;
  state?: SchedulingEventState;
  onSelect?: () => void;
  className?: string;
};

/** A calendar event shown as a single-line chip or a larger block. Selecting it reports through onSelect. */
export function SchedulingEvent({
  title,
  time,
  context,
  presentation = "chip",
  state = "default",
  onSelect,
  className,
}: SchedulingEventProps) {
  const isBlock = presentation === "block";

  return (
    <button
      className={cn(
        "flex w-full min-w-0 rounded-lg bg-primary/10 text-left text-foreground",
        isBlock ? "flex-col gap-0.5 p-(--spacing-s)" : "items-center gap-1 px-1.5 py-0.5",
        state === "focus" && "ring-2 ring-ring",
        className,
      )}
      data-presentation={presentation}
      data-slot="scheduling-event"
      data-state={state}
      onClick={onSelect}
      type="button"
    >
      <span className={cn("min-w-0 truncate font-medium", isBlock ? "text-sm" : "text-xs")}>
        {title}
      </span>
      {isBlock && time ? <span className="text-xs text-muted-foreground">{time}</span> : null}
      {isBlock && context ? (
        <span className="truncate text-xs text-muted-foreground">{context}</span>
      ) : null}
    </button>
  );
}
