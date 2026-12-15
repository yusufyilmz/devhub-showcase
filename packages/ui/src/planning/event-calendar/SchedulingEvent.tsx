import { cn } from "@shared/theme/cn";

import { Button } from "../../actions/button";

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
    <Button
      className={cn(
        "flex w-full min-w-0 cursor-pointer overflow-hidden rounded-md border-l-2 border-primary bg-muted text-left text-foreground outline-none focus-visible:outline-2 focus-visible:outline-ring",
        isBlock ? "flex-col justify-start p-s" : "items-center gap-xs px-s",
        state === "focus" && "ring-2 ring-inset ring-primary",
        className,
      )}
      data-presentation={presentation}
      data-slot="scheduling-event"
      data-state={state}
      onClick={onSelect}
      type="button"
      unstyled
    >
      <span
        className={cn(
          "min-w-0 max-w-full shrink-0 truncate text-xs font-medium leading-normal",
          isBlock && "text-sm leading-5",
        )}
      >
        {title}
      </span>
      {isBlock && time ? (
        <span className="shrink-0 truncate text-xs leading-normal text-muted-foreground">
          {time}
        </span>
      ) : null}
      {isBlock && context ? (
        <span className="truncate text-xs leading-normal text-muted-foreground">{context}</span>
      ) : null}
    </Button>
  );
}
