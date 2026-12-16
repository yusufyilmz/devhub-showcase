"use client";

import { useEffect, useId, useRef, useState } from "react";

import { cn } from "@shared/theme/cn";

import { Button } from "../../actions/button";
import { MotionPresence } from "../../motion";
import { Typography } from "../../typography/typography";
import { ActivityItemLoading } from "../activity";
import { CommentComposer } from "./CommentComposer";
import { CommentItem } from "./CommentItem";

export type CommentThreadEntry = {
  id: string;
  /** Name of the person who wrote the comment. */
  author: string;
  /** Relative time, such as "3h ago". */
  time: string;
  body: string;
  avatarSrc?: string;
  /** Short initials for the avatar fallback. */
  initials?: string;
  likeCount?: number;
  liked?: boolean;
  /** Plays a single entrance for a comment that was just added. */
  isNew?: boolean;
  /** Replies are shown indented under their comment. */
  replies?: CommentThreadEntry[];
};

export type CommentsState = "ready" | "loading" | "error";

export type CommentsProps = {
  className?: string;
  /** Distinguishes this thread when several comment panels share a page. */
  label?: string;
  /** Top-level comments from saved data, each with its replies. */
  comments?: CommentThreadEntry[];
  state?: CommentsState;
  /** Shows every comment. Leave out to let the panel keep its own state. */
  expanded?: boolean;
  defaultExpanded?: boolean;
  onExpandedChange?: (expanded: boolean) => void;
  /** How many top-level comments show before "View more comments". */
  previewCount?: number;
  /** The signed-in user, shown beside the composer. */
  currentUser?: { avatarSrc?: string; initials?: string };
  /** Narrow layout: hides the emoji button and tightens the thread indent. */
  compact?: boolean;
  /** True while the host saves a new comment. */
  submitting?: boolean;
  /** Shown under the composer when the host could not save a comment. */
  submitError?: string;
  /** Receives the trimmed text of a new top-level comment. */
  onSubmit?: (text: string) => void;
  /** Controlled composer draft. Clear it after a successful save. */
  draft?: string;
  onDraftChange?: (text: string) => void;
  /** Optional media action owned by the host. */
  onAddMedia?: () => void;
  /** Optional emoji action owned by the host. */
  onAddEmoji?: () => void;
  /** Polite status such as "Comment posted." for screen readers. */
  announcement?: string;
  onLike?: (id: string) => void;
  onReply?: (id: string) => void;
  onShowReactions?: (id: string) => void;
  onRetry?: () => void;
};

/**
 * A comment panel: the composer, then the thread. Collapsed threads show a preview
 * and a toggle; the host supplies the data, saving and retry.
 */
export function Comments({
  className,
  label = "Comments",
  comments = [],
  state = "ready",
  expanded: controlledExpanded,
  defaultExpanded = false,
  onExpandedChange,
  previewCount = 1,
  currentUser,
  compact = false,
  submitting = false,
  submitError,
  onSubmit,
  draft,
  onDraftChange,
  onAddMedia,
  onAddEmoji,
  announcement,
  onLike,
  onReply,
  onShowReactions,
  onRetry,
}: CommentsProps) {
  const [internalExpanded, setInternalExpanded] = useState(defaultExpanded);
  const expanded = controlledExpanded ?? internalExpanded;
  const threadId = useId();
  const panelRef = useRef<HTMLElement>(null);
  const hiddenCount = Math.max(comments.length - previewCount, 0);
  const preview = comments.slice(0, previewCount);
  const remaining = comments.slice(previewCount);

  function toggle() {
    const next = !expanded;
    if (controlledExpanded === undefined) setInternalExpanded(next);
    onExpandedChange?.(next);
  }

  return (
    <section
      aria-label={label}
      className={cn(
        "flex w-full max-w-[752px] flex-col rounded-xl bg-card p-md text-card-foreground shadow-sm",
        "gap-sm",
        compact ? "ring-1 ring-inset ring-border" : "border border-border",
        className,
      )}
      data-expanded={expanded || undefined}
      data-slot="comments"
      data-state={state}
      ref={panelRef}
      tabIndex={-1}
    >
      <CommentComposer
        avatarSrc={currentUser?.avatarSrc}
        className={cn(compact && "min-h-14 justify-center")}
        compact={compact}
        error={submitError}
        initials={currentUser?.initials}
        onAddEmoji={onAddEmoji}
        onAddMedia={onAddMedia}
        onSubmit={onSubmit}
        onValueChange={onDraftChange}
        submitting={submitting}
        value={draft}
      />

      {state === "loading" && <CommentsLoading compact={compact} />}

      {state === "error" ? (
        <CommentsError
          compact={compact}
          onRetry={
            onRetry
              ? () => {
                  panelRef.current?.focus({ preventScroll: true });
                  onRetry();
                }
              : undefined
          }
        />
      ) : null}

      {state === "ready" && comments.length === 0 ? (
        <Typography
          as="p"
          className={cn(
            "text-sm text-muted-foreground",
            compact ? "leading-normal tracking-tight" : "py-sm",
          )}
          variant="inherit"
        >
          No comments yet. Be the first to share your thoughts.
        </Typography>
      ) : null}

      {state === "ready" && comments.length > 0 ? (
        <>
          <div className="grid gap-xs" id={threadId}>
            {preview.length > 0 ? (
              <CommentThread
                compact={compact}
                entries={preview}
                onLike={onLike}
                onReply={onReply}
                onShowReactions={onShowReactions}
              />
            ) : null}
            {hiddenCount > 0 ? (
              <MotionPresence preset="expand" show={expanded}>
                <CommentThread
                  compact={compact}
                  entries={remaining}
                  onLike={onLike}
                  onReply={onReply}
                  onShowReactions={onShowReactions}
                  start={previewCount + 1}
                />
              </MotionPresence>
            ) : null}
          </div>
          <CommentsToggle
            controlsId={threadId}
            expanded={expanded}
            onToggle={toggle}
            visible={hiddenCount > 0 || expanded}
          />
        </>
      ) : null}

      <span className="sr-only" role="status">
        {announcement ?? ""}
      </span>
    </section>
  );
}

function CommentsToggle({
  controlsId,
  expanded,
  onToggle,
  visible,
}: {
  controlsId: string;
  expanded: boolean;
  onToggle: () => void;
  visible: boolean;
}) {
  const toggleRef = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const button = toggleRef.current;
    if (!visible || !button || typeof ResizeObserver === "undefined") return;
    const thread = button.ownerDocument.getElementById(controlsId);
    if (!thread) return;
    // Keep keyboard focus visible as the preceding thread expands or collapses.
    const observer = new ResizeObserver(() => {
      if (button.matches(":focus-visible")) button.scrollIntoView({ block: "nearest" });
    });
    observer.observe(thread);
    return () => observer.disconnect();
  }, [controlsId, visible]);
  if (!visible) return null;
  return (
    <div className="flex justify-center">
      <Button
        aria-controls={controlsId}
        aria-expanded={expanded}
        onClick={onToggle}
        ref={toggleRef}
        variant="ghost"
      >
        {expanded ? "Show fewer comments" : "View more comments"}
      </Button>
    </div>
  );
}

function CommentsLoading({ compact }: { compact: boolean }) {
  return (
    <div role="status">
      <span className="sr-only">Loading comments</span>
      <div aria-hidden="true" className={cn("flex flex-col", compact ? "gap-sm" : "gap-xs")}>
        <ActivityItemLoading />
        <ActivityItemLoading />
        <ActivityItemLoading />
      </div>
    </div>
  );
}

function CommentsError({ onRetry, compact }: { onRetry?: () => void; compact: boolean }) {
  return (
    <div
      className={cn("flex flex-col items-center gap-s text-center", compact ? "py-md" : "py-lg")}
      role="alert"
    >
      <Typography
        as="p"
        className={cn(
          "font-medium text-foreground",
          compact ? "text-sm leading-normal" : "text-base",
        )}
        variant="inherit"
      >
        Could not load comments.
      </Typography>
      <Typography
        as="p"
        className={cn("text-sm text-muted-foreground", compact && "leading-normal")}
        variant="inherit"
      >
        Please try again in a moment.
      </Typography>
      {onRetry ? (
        <Button onClick={onRetry} size="default" variant="outline">
          Try again
        </Button>
      ) : null}
    </div>
  );
}

function CommentThread({
  entries,
  compact,
  depth = 0,
  start,
  onLike,
  onReply,
  onShowReactions,
}: {
  entries: CommentThreadEntry[];
  compact: boolean;
  depth?: number;
  start?: number;
  onLike?: (id: string) => void;
  onReply?: (id: string) => void;
  onShowReactions?: (id: string) => void;
}) {
  return (
    <ol
      className={cn(
        "flex flex-col gap-xs",
        // Include the 1px rule in the fixed 44/20px offset. Cap nesting on narrow screens.
        depth > 0 && depth <= 3 && "ms-[19px] border-s border-border",
        depth > 0 && depth <= 3 && !compact && "ps-[24px]",
      )}
      start={start}
    >
      {entries.map((entry, index) => (
        <li
          className={cn(
            "flex min-w-0 flex-col",
            compact && "gap-xs",
            depth === 0 && (index > 0 || (start ?? 1) > 1) && "border-t border-border/70 pt-xs",
          )}
          key={entry.id}
        >
          <CommentItem
            author={entry.author}
            avatarSrc={entry.avatarSrc}
            body={entry.body}
            className={compact ? "py-sm" : undefined}
            initials={entry.initials}
            isNew={entry.isNew}
            likeCount={entry.likeCount}
            liked={entry.liked}
            onLike={onLike ? () => onLike(entry.id) : undefined}
            onReply={onReply ? () => onReply(entry.id) : undefined}
            onShowReactions={onShowReactions ? () => onShowReactions(entry.id) : undefined}
            time={entry.time}
          />
          {entry.replies && entry.replies.length > 0 ? (
            <CommentThread
              compact={compact}
              depth={depth + 1}
              entries={entry.replies}
              onLike={onLike}
              onReply={onReply}
              onShowReactions={onShowReactions}
            />
          ) : null}
        </li>
      ))}
    </ol>
  );
}
