import { Reply, ThumbsUp } from "lucide-react";

import { cn } from "@shared/theme/cn";

import { Button } from "../../actions/button";
import { Avatar } from "../../feedback/avatar";
import { Typography } from "../../typography/typography";

export type CommentItemProps = {
  className?: string;
  /** Name of the person who wrote the comment. */
  author: string;
  /** Relative time, such as "3h ago". */
  time: string;
  /** The comment text. */
  body: string;
  /** Author profile image. Initials show when it is missing. */
  avatarSrc?: string;
  /** Short initials for the avatar fallback. */
  initials?: string;
  /** Number of likes from host data. Shown only when it is given. */
  likeCount?: number;
  /** Opens the list of people who reacted. Without it, the count is plain text. */
  onShowReactions?: () => void;
  /** Whether the signed-in user has liked the comment. */
  liked?: boolean;
  /** Toggles the like. The host saves it; leave out to hide the Like control. */
  onLike?: () => void;
  /** Starts a reply. Leave out to hide the Reply control. */
  onReply?: () => void;
  /** Plays a single entrance for a row that was just added. Existing rows stay still. */
  isNew?: boolean;
};

/**
 * One comment in a thread. Like and Reply appear only when the host gives them a
 * handler, so no control is shown without permission or saved data behind it.
 */
export function CommentItem({
  className,
  author,
  time,
  body,
  avatarSrc,
  initials = "",
  likeCount,
  onShowReactions,
  liked = false,
  onLike,
  onReply,
  isNew = false,
}: CommentItemProps) {
  const hasCount = likeCount !== undefined && likeCount > 0;
  const hasActions = hasCount || onLike || onReply;

  return (
    <article
      className={cn(
        "flex w-full min-w-0 items-start gap-sm rounded-md p-s",
        isNew && "motion-fade [--motion-fade-duration:var(--transition-base)]",
        className,
      )}
      data-new={isNew || undefined}
      data-slot="comment-item"
    >
      <Avatar alt="" initials={initials} size="default" src={avatarSrc} />
      <div className="flex min-w-0 flex-1 flex-col gap-xs">
        <div className="flex flex-wrap items-center gap-s">
          <span className="min-w-0 font-medium text-sm leading-[21px] text-foreground wrap-anywhere">
            {author}
          </span>
          <span className="text-xs leading-[18px] text-muted-foreground">{time}</span>
        </div>
        <Typography
          as="p"
          className="text-sm leading-[21px] text-foreground [overflow-wrap:anywhere]"
          variant="inherit"
        >
          {body}
        </Typography>
        {hasActions ? (
          <CommentItemActions
            likeCount={likeCount}
            liked={liked}
            onLike={onLike}
            onReply={onReply}
            onShowReactions={onShowReactions}
          />
        ) : null}
      </div>
    </article>
  );
}

function CommentItemActions({
  likeCount,
  onShowReactions,
  liked,
  onLike,
  onReply,
}: Pick<CommentItemProps, "likeCount" | "onShowReactions" | "liked" | "onLike" | "onReply">) {
  const hasCount = likeCount !== undefined && likeCount > 0;
  const countLabel = `${likeCount} ${likeCount === 1 ? "like" : "likes"}`;
  return (
    <div className="flex flex-wrap items-center gap-xs">
      {hasCount && onShowReactions ? (
        <Button className="text-foreground" onClick={onShowReactions} variant="ghost">
          {countLabel}
        </Button>
      ) : null}
      {hasCount && !onShowReactions ? (
        <span className="inline-flex h-8 items-center gap-1 px-3 text-sm font-medium text-foreground">
          {countLabel}
        </span>
      ) : null}
      {onLike ? (
        <Button
          aria-label="Like"
          aria-pressed={liked}
          className="text-foreground aria-pressed:bg-primary/10 aria-pressed:text-primary transition-colors motion-duration-fast"
          onClick={onLike}
          size="icon"
          title={liked ? "Unlike" : "Like"}
          variant="ghost"
        >
          <ThumbsUp aria-hidden="true" className={liked ? "fill-current" : undefined} />
        </Button>
      ) : null}
      {onReply ? (
        <Button
          aria-label="Reply"
          className="text-foreground"
          onClick={onReply}
          size="icon"
          title="Reply"
          variant="ghost"
        >
          <Reply aria-hidden="true" />
        </Button>
      ) : null}
    </div>
  );
}
