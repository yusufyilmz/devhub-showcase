import { cn } from "cn";
import { Plus, Reply } from "lucide-react";

import { Button } from "../../actions/button";

export type BoardCardCommentsState = "loading" | "empty" | "error" | "ready";

export type BoardCardCommentsProps = {
  className?: string;
  /** Loading, empty, error or ready comments panel. */
  state?: BoardCardCommentsState;
  /** Number of comments on the card. Shown in the ready state. */
  count?: number;
  /** Latest comment text. Shown in quotes in the ready state. */
  latestComment?: string;
  /** Opens the comment composer. Leave out to hide the control. */
  onAddComment?: () => void;
  /** Retries loading comments. Leave out to hide the control. */
  onRetry?: () => void;
  /** Opens a reply on the latest comment. Leave out to hide the control. */
  onReply?: () => void;
};

const headings: Record<BoardCardCommentsState, string> = {
  empty: "No comments yet",
  error: "Comments did not load",
  loading: "Comments",
  ready: "",
};

/** The comments panel for a board card, with loading, empty, error and ready states. */
export function BoardCardComments({
  className,
  state = "ready",
  count = 0,
  latestComment,
  onAddComment,
  onRetry,
  onReply,
}: BoardCardCommentsProps) {
  const heading =
    state === "ready" ? (count === 1 ? "1 comment" : `${count} comments`) : headings[state];

  return (
    <section
      aria-busy={state === "loading"}
      className={cn(
        "flex w-[300px] max-w-full flex-col gap-(--spacing-xs) rounded-lg border border-border bg-card p-(--spacing-md) text-card-foreground shadow-sm",
        className,
      )}
      data-slot="board-card-comments"
      data-state={state}
    >
      <h3 className="text-base leading-6 text-foreground">{heading}</h3>
      {state === "loading" ? (
        <p className="text-sm leading-5 text-muted-foreground" role="status">
          Loading comments…
        </p>
      ) : null}
      {state === "empty" ? (
        <p className="text-sm leading-5 text-muted-foreground">Add the first note.</p>
      ) : null}
      {state === "error" ? (
        <p className="text-sm leading-5 text-muted-foreground">The card is still available.</p>
      ) : null}
      {state === "ready" && latestComment ? (
        <p className="text-sm leading-5 text-muted-foreground">{`“${latestComment}”`}</p>
      ) : null}

      {state === "empty" && onAddComment ? (
        <Button className="self-start" onClick={onAddComment} type="button">
          <Plus aria-hidden />
          Add comment
        </Button>
      ) : null}
      {state === "error" && onRetry ? (
        <Button className="self-start" onClick={onRetry} type="button">
          Try again
        </Button>
      ) : null}
      {state === "ready" && onReply ? (
        <Button className="self-start" onClick={onReply} type="button" variant="outline">
          <Reply aria-hidden />
          Reply
        </Button>
      ) : null}
    </section>
  );
}
