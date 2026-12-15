import { Plus, Reply } from "lucide-react";

import { cn } from "@shared/theme/cn";

import { Button } from "../../actions/button";
import { Comments, type CommentsProps } from "../../socials/comment";
import { Typography } from "../../typography/typography";

export type BoardCardCommentsState = "loading" | "empty" | "error" | "ready";

export type BoardCardCommentsProps = Omit<CommentsProps, "state" | "compact" | "onReply"> & {
  state?: BoardCardCommentsState;
  /** Legacy hosts may only have a count and the latest excerpt. */
  count?: number;
  latestComment?: string;
  onAddComment?: () => void;
  onReply?: () => void;
  onReplyToComment?: CommentsProps["onReply"];
};

/** Compatibility for Board callers. The shared thread owns disclosure, replies and retry. */
export function BoardCardComments({
  state = "ready",
  className,
  comments,
  count,
  latestComment,
  onAddComment,
  onReply,
  onReplyToComment,
  ...thread
}: BoardCardCommentsProps) {
  const summary =
    state === "ready" &&
    comments === undefined &&
    (count !== undefined || latestComment !== undefined);
  return (
    <div
      className={cn("w-[375px] max-w-full", className)}
      data-slot="board-card-comments"
      data-state={state}
    >
      {summary ? (
        <div className="flex flex-col gap-s rounded-xl border border-border bg-card p-md text-card-foreground shadow-sm">
          <Typography as="h3" variant="h6">
            {count === 1 ? "1 comment" : `${count ?? 0} comments`}
          </Typography>
          {latestComment && (
            <Typography as="p" color="muted" variant="small">{`“${latestComment}”`}</Typography>
          )}
          {onReply && (
            <Button
              className="self-start"
              onClick={onReply}
              size="sm"
              type="button"
              variant="outline"
            >
              <Reply aria-hidden />
              Reply
            </Button>
          )}
        </div>
      ) : (
        <Comments
          {...thread}
          comments={state === "empty" ? [] : comments}
          compact
          onReply={onReplyToComment ?? onReply}
          state={state === "empty" ? "ready" : state}
        />
      )}
      {state === "empty" && onAddComment && !thread.onSubmit && (
        <Button className="mt-s" onClick={onAddComment} size="sm" type="button">
          <Plus aria-hidden />
          Add comment
        </Button>
      )}
    </div>
  );
}
