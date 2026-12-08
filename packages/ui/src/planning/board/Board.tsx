import type { ComponentProps, ReactNode } from "react";

import { cn } from "cn";

import { Button } from "../../actions/button";
import { StudioButton } from "../../actions/studio-button";

export type BoardCardProps = Omit<ComponentProps<"div">, "title"> & {
  meta?: string;
  state?: "default" | "focused" | "moving";
  title: string;
};

/** Board card. Shared task card; maps to the Trello card. */
export function BoardCard({ className, meta, state = "default", title, ...props }: BoardCardProps) {
  return (
    <div
      className={cn(
        "flex flex-col gap-1.5 rounded-lg border border-border bg-card p-3 shadow-sm",
        state === "focused" && "ring-[3px] ring-ring/50",
        state === "moving" && "opacity-60 shadow-md",
        className,
      )}
      data-slot="planning-board-card"
      data-state={state}
      {...props}
    >
      <p className="text-base text-foreground">{title}</p>
      {meta ? <p className="text-sm font-medium text-muted-foreground">{meta}</p> : null}
    </div>
  );
}

export type BoardColumnProps = Omit<ComponentProps<"section">, "title"> & {
  cards?: (BoardCardProps & { id: string })[];
  loading?: boolean;
  onAddCard?: () => void;
  title: string;
};

/** Board column with cards, an empty state and a loading state. */
export function BoardColumn({
  cards = [],
  className,
  loading = false,
  onAddCard,
  title,
  ...props
}: BoardColumnProps) {
  return (
    <section
      aria-busy={loading || undefined}
      className={cn("flex w-[284px] max-w-full flex-col gap-2 rounded-lg bg-muted p-3", className)}
      data-slot="planning-board-column"
      data-state={loading ? "loading" : cards.length ? "filled" : "empty"}
      {...props}
    >
      <h3 className="text-[length:var(--text-item,19px)] leading-6 font-semibold text-foreground">
        {title}
      </h3>
      {loading ? (
        <p className="text-sm text-muted-foreground">Loading cards…</p>
      ) : (
        cards.map(({ id, ...card }) => <BoardCard key={id} {...card} />)
      )}
      {!loading && cards.length === 0 ? (
        <p className="text-sm text-muted-foreground">No cards yet</p>
      ) : null}
      {onAddCard && !loading ? (
        <Button className="self-start" onClick={onAddCard} size="sm" type="button" variant="ghost">
          Add card
        </Button>
      ) : null}
    </section>
  );
}

export type BoardCardCommentsProps = {
  actions?: ReactNode;
  className?: string;
  comments?: string[];
  onRetry?: () => void;
  state?: "loading" | "empty" | "error" | "ready";
};

/** Comment states shown in the card detail modal. */
export function BoardCardComments({
  actions,
  className,
  comments = [],
  onRetry,
  state = "ready",
}: BoardCardCommentsProps) {
  const heading =
    state === "ready"
      ? `${comments.length} ${comments.length === 1 ? "comment" : "comments"}`
      : state === "loading"
        ? "Loading comments…"
        : state === "empty"
          ? "No comments yet"
          : "Comments unavailable";
  return (
    <div
      aria-busy={state === "loading" || undefined}
      className={cn("flex flex-col gap-2 rounded-lg border border-border bg-card p-4", className)}
      data-slot="planning-board-card-comments"
      data-state={state}
    >
      <h3 className="text-[length:var(--text-item,19px)] leading-6 font-semibold text-foreground">
        {heading}
      </h3>
      {state === "ready"
        ? comments.map((comment) => (
            <p className="text-sm font-medium text-muted-foreground" key={comment}>
              “{comment}”
            </p>
          ))
        : null}
      {state === "error" ? (
        <p className="text-sm text-destructive" role="alert">
          Could not load comments.{" "}
          {onRetry ? (
            <StudioButton className="underline" onClick={onRetry} type="button" variant="unstyled">
              Retry
            </StudioButton>
          ) : null}
        </p>
      ) : null}
      {actions}
    </div>
  );
}
