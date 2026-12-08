"use client";

import { useState } from "react";

import { cn } from "cn";
import { Image as ImageIcon, Send, Smile, ThumbsUp, X } from "lucide-react";

import { Button } from "../../actions/button";
import { Avatar, AvatarFallback, AvatarImage } from "../../core/avatar";
import { Skeleton } from "../../core/skeleton";
import { Input } from "../../forms/input/input";

export type CommentData = {
  author: string;
  avatarSrc?: string;
  body: string;
  id: string;
  likes?: number;
  replies?: CommentData[];
  time: string;
};

function initialsOf(name: string) {
  return name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

function UserAvatar({ name, src }: { name: string; src?: string }) {
  return (
    <Avatar>
      {src ? <AvatarImage alt="" src={src} /> : null}
      <AvatarFallback>{initialsOf(name)}</AvatarFallback>
    </Avatar>
  );
}

export type CommentItemProps = {
  className?: string;
  comment: Omit<CommentData, "id" | "replies">;
  onLike?: () => void;
  onReply?: () => void;
};

/** Reusable comment row. Like and reply render only when handlers are provided. */
export function CommentItem({ className, comment, onLike, onReply }: CommentItemProps) {
  return (
    <div
      className={cn(
        "flex items-start gap-(--spacing-sm) px-(--spacing-s) py-(--spacing-sm)",
        className,
      )}
      data-slot="social-comment-item"
    >
      <UserAvatar name={comment.author} src={comment.avatarSrc} />
      <div className="flex min-w-0 flex-1 flex-col gap-(--spacing-xs)">
        <div className="flex flex-wrap items-center gap-(--spacing-s)">
          <p className="text-sm font-medium text-foreground">{comment.author}</p>
          <p className="text-xs text-muted-foreground">{comment.time}</p>
        </div>
        <p className="text-sm wrap-anywhere text-foreground">{comment.body}</p>
        {onLike || onReply ? (
          <div className="flex items-center gap-(--spacing-xs)">
            {comment.likes ? (
              <Button onClick={onLike} size="sm" variant="link">
                <ThumbsUp /> {comment.likes} {comment.likes === 1 ? "like" : "likes"}
              </Button>
            ) : null}
            {onLike ? (
              <Button onClick={onLike} size="sm" variant="link">
                Like
              </Button>
            ) : null}
            {onReply ? (
              <Button onClick={onReply} size="sm" variant="link">
                Reply
              </Button>
            ) : null}
          </div>
        ) : null}
      </div>
    </div>
  );
}

export type CommentComposerProps = {
  author?: string;
  avatarSrc?: string;
  className?: string;
  onAttachImage?: () => void;
  onEmoji?: () => void;
  onSubmit?: (text: string) => void;
  placeholder?: string;
};

/** Comment input row with optional emoji / image actions and a send button. */
export function CommentComposer({
  author = "You",
  avatarSrc,
  className,
  onAttachImage,
  onEmoji,
  onSubmit,
  placeholder = "Write a comment...",
}: CommentComposerProps) {
  const [text, setText] = useState("");
  return (
    <form
      className={cn("flex h-14 items-center gap-(--spacing-s) px-(--spacing-s)", className)}
      data-slot="social-comment-composer"
      onSubmit={(event) => {
        event.preventDefault();
        const value = text.trim();
        if (!value || !onSubmit) return;
        onSubmit(value);
        setText("");
      }}
    >
      <UserAvatar name={author} src={avatarSrc} />
      <Input
        aria-label="Comment"
        className="min-w-0 flex-1"
        onChange={(event) => setText(event.target.value)}
        placeholder={placeholder}
        value={text}
      />
      {onEmoji ? (
        <Button aria-label="Add emoji" onClick={onEmoji} size="icon" type="button" variant="ghost">
          <Smile />
        </Button>
      ) : null}
      {onAttachImage ? (
        <Button
          aria-label="Attach image"
          onClick={onAttachImage}
          size="icon"
          type="button"
          variant="ghost"
        >
          <ImageIcon />
        </Button>
      ) : null}
      <Button
        aria-label="Send comment"
        disabled={!text.trim() || !onSubmit}
        size="icon"
        type="submit"
      >
        <Send />
      </Button>
    </form>
  );
}

export type CommentsProps = {
  author?: string;
  className?: string;
  comments?: CommentData[];
  /** Number of top-level comments to show while collapsed */
  collapsedCount?: number;
  defaultExpanded?: boolean;
  onLike?: (id: string) => void;
  onReply?: (id: string) => void;
  onRetry?: () => void;
  onSubmit?: (text: string) => void;
  state?: "ready" | "loading" | "error";
};

function CommentThread({
  collapsedCount,
  comments,
  expanded,
  onLike,
  onReply,
  onToggle,
}: {
  collapsedCount: number;
  comments: CommentData[];
  expanded: boolean;
  onLike?: (id: string) => void;
  onReply?: (id: string) => void;
  onToggle: () => void;
}) {
  const visible = expanded ? comments : comments.slice(0, collapsedCount);
  const hidden = comments.length - visible.length;
  return (
    <div className="flex flex-col gap-(--spacing-xs)">
      {visible.map((comment) => (
        <div key={comment.id}>
          <CommentItem
            comment={comment}
            onLike={onLike ? () => onLike(comment.id) : undefined}
            onReply={onReply ? () => onReply(comment.id) : undefined}
          />
          {comment.replies?.length ? (
            <div className="ml-11 flex border-l border-border">
              <div className="flex-1">
                {comment.replies.map((reply) => (
                  <CommentItem
                    comment={reply}
                    key={reply.id}
                    onLike={onLike ? () => onLike(reply.id) : undefined}
                    onReply={onReply ? () => onReply(reply.id) : undefined}
                  />
                ))}
              </div>
            </div>
          ) : null}
        </div>
      ))}
      {comments.length > collapsedCount ? (
        <Button
          aria-expanded={expanded}
          className="self-center"
          onClick={onToggle}
          size="sm"
          type="button"
          variant="ghost"
        >
          {expanded
            ? "Show fewer comments"
            : `Show ${hidden} more ${hidden === 1 ? "comment" : "comments"}`}
        </Button>
      ) : null}
    </div>
  );
}

/** Comment thread: composer, nested replies and a show more/fewer toggle. */
export function Comments({
  author,
  className,
  collapsedCount = 2,
  comments = [],
  defaultExpanded = false,
  onLike,
  onReply,
  onRetry,
  onSubmit,
  state = "ready",
}: CommentsProps) {
  const [expanded, setExpanded] = useState(defaultExpanded);
  return (
    <section
      className={cn(
        "flex flex-col gap-(--spacing-sm) rounded-xl border border-border bg-card p-(--spacing-md)",
        className,
      )}
      data-slot="social-comments"
      data-state={state}
    >
      <CommentComposer author={author} onSubmit={onSubmit} />
      {state === "loading" ? (
        <div aria-busy className="flex flex-col gap-(--spacing-sm)">
          {[0, 1].map((key) => (
            <div className="flex gap-(--spacing-sm) p-(--spacing-s)" key={key}>
              <Skeleton className="size-8 rounded-full" />
              <div className="flex flex-1 flex-col gap-(--spacing-xs)">
                <Skeleton className="h-4 w-1/4" />
                <Skeleton className="h-4 w-3/4" />
              </div>
            </div>
          ))}
        </div>
      ) : state === "error" ? (
        <div className="flex items-center gap-(--spacing-s) text-sm text-destructive" role="alert">
          Could not load comments.
          {onRetry ? (
            <Button onClick={onRetry} size="sm" variant="outline">
              Retry
            </Button>
          ) : null}
        </div>
      ) : comments.length === 0 ? (
        <p className="py-sm text-center text-sm text-muted-foreground">No comments yet</p>
      ) : (
        <CommentThread
          collapsedCount={collapsedCount}
          comments={comments}
          expanded={expanded}
          onLike={onLike}
          onReply={onReply}
          onToggle={() => setExpanded((value) => !value)}
        />
      )}
    </section>
  );
}

export type Reaction = { actor: string; id: string; kind?: "like"; label?: string };

export type CommentReactionsProps = {
  className?: string;
  onClose?: () => void;
  reactions: Reaction[];
};

/** Reaction list with All / Likes filters. */
export function CommentReactions({ className, onClose, reactions }: CommentReactionsProps) {
  const [filter, setFilter] = useState<"all" | "like">("all");
  const shown =
    filter === "all"
      ? reactions
      : reactions.filter((reaction) => (reaction.kind ?? "like") === filter);
  const likes = reactions.filter((reaction) => (reaction.kind ?? "like") === "like").length;
  return (
    <section
      className={cn(
        "flex w-[344px] max-w-full flex-col gap-(--spacing-sm) rounded-xl border border-border bg-card p-(--spacing-md)",
        className,
      )}
      data-slot="social-comment-reactions"
    >
      <header className="flex items-center justify-between gap-(--spacing-s)">
        <h2 className="text-2xl leading-tight font-semibold tracking-tight text-foreground">
          Reactions
        </h2>
        {onClose ? (
          <Button aria-label="Close" onClick={onClose} size="icon" variant="ghost">
            <X />
          </Button>
        ) : null}
      </header>
      <div className="flex items-center gap-(--spacing-s)">
        <Button
          aria-pressed={filter === "all"}
          onClick={() => setFilter("all")}
          type="button"
          variant={filter === "all" ? "default" : "outline"}
        >
          All {reactions.length}
        </Button>
        <Button
          aria-pressed={filter === "like"}
          onClick={() => setFilter("like")}
          type="button"
          variant={filter === "like" ? "default" : "outline"}
        >
          <ThumbsUp /> Likes {likes}
        </Button>
      </div>
      {shown.map((reaction) => (
        <div
          className="flex items-center gap-(--spacing-sm) rounded-md p-(--spacing-s)"
          key={reaction.id}
        >
          <UserAvatar name={reaction.actor} />
          <div className="flex flex-col gap-(--spacing-xs)">
            <p className="text-sm text-foreground">{reaction.actor}</p>
            <p className="text-xs text-muted-foreground">
              {reaction.label ?? "Liked this comment"}
            </p>
          </div>
        </div>
      ))}
    </section>
  );
}
