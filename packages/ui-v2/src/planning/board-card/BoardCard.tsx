import { cn } from "cn";

export type BoardCardState = "default" | "focused" | "moving";

export type BoardCardProps = {
  className?: string;
  /** Card title. */
  title: string;
  /** Secondary line, such as the due date and comment count. */
  meta?: string;
  /** Focused shows a ring; moving shows a lifted card with a dashed border. */
  state?: BoardCardState;
};

const stateClasses: Record<BoardCardState, string> = {
  default: "border-border",
  focused: "border-2 border-ring",
  moving: "border-dashed border-primary shadow-lg",
};

/** One task on a board column. Presentation only; the host handles opening and moving it. */
export function BoardCard({ className, title, meta, state = "default" }: BoardCardProps) {
  return (
    <article
      className={cn(
        "flex w-[260px] max-w-full flex-col gap-1.5 rounded-lg border bg-card p-3 text-card-foreground shadow-sm",
        stateClasses[state],
        className,
      )}
      data-slot="board-card"
      data-state={state}
    >
      <h3 className="text-base leading-6 text-foreground">{title}</h3>
      {meta ? <p className="text-sm font-medium leading-5 text-muted-foreground">{meta}</p> : null}
    </article>
  );
}
