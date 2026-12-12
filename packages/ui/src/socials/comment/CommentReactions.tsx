"use client";

import { type KeyboardEvent, useId, useState } from "react";

import { cn } from "cn";
import { ThumbsUp, X } from "lucide-react";

import { Button } from "../../actions/button";
import { Typography } from "../../typography/typography";
import { ActivityItem, ActivityItemLoading } from "../activity";

export type CommentReaction = {
  id: string;
  /** Name of the person who reacted. */
  name: string;
  /** Short initials for the avatar fallback. */
  initials?: string;
  /** Profile image. Initials show when it is missing. */
  avatarSrc?: string;
  /** Only likes are supported today. */
  kind: "like";
};

export type CommentReactionsState = "ready" | "loading" | "error";
export type CommentReactionsFilter = "all" | "likes";

export type CommentReactionsProps = {
  className?: string;
  /** Who reacted, from saved data. Counts in the filters come from this list. */
  reactions?: CommentReaction[];
  state?: CommentReactionsState;
  /** Heading for the panel. */
  title?: string;
  /** Distinguishes the panel when several appear together. Defaults to its title. */
  label?: string;
  /** Selected filter. Leave out to let the panel keep its own filter. */
  filter?: CommentReactionsFilter;
  defaultFilter?: CommentReactionsFilter;
  onFilterChange?: (filter: CommentReactionsFilter) => void;
  /** Shows a close button and closes on Escape when given. */
  onClose?: () => void;
  onRetry?: () => void;
};

const filterLabel: Record<CommentReactionsFilter, string> = {
  all: "All",
  likes: "Likes",
};

function ReactionFilters({
  counts,
  filter,
  onSelect,
}: {
  counts: Record<CommentReactionsFilter, number>;
  filter: CommentReactionsFilter;
  onSelect: (next: CommentReactionsFilter) => void;
}) {
  return (
    <fieldset className="m-0 flex min-w-0 flex-wrap gap-(--spacing-s) border-0 p-0">
      <legend className="sr-only">Filter reactions</legend>
      {(Object.keys(filterLabel) as CommentReactionsFilter[]).map((key) => {
        const active = filter === key;
        return (
          <Button
            aria-pressed={active}
            key={key}
            onClick={() => onSelect(key)}
            size="default"
            variant={active ? "default" : "outline"}
          >
            {key === "likes" ? <ThumbsUp aria-hidden="true" /> : null}
            {filterLabel[key]} {counts[key]}
          </Button>
        );
      })}
    </fieldset>
  );
}

/**
 * The list of people who reacted to a comment. Filters and counts come from the
 * reaction data the host passes in; nothing is invented when that data is empty.
 */
export function CommentReactions({
  className,
  reactions = [],
  state = "ready",
  title = "Reactions",
  label,
  filter: controlledFilter,
  defaultFilter = "all",
  onFilterChange,
  onClose,
  onRetry,
}: CommentReactionsProps) {
  const [internalFilter, setInternalFilter] = useState<CommentReactionsFilter>(defaultFilter);
  const filter = controlledFilter ?? internalFilter;
  const titleId = useId();
  const likeCount = reactions.filter((reaction) => reaction.kind === "like").length;
  const counts: Record<CommentReactionsFilter, number> = {
    all: reactions.length,
    likes: likeCount,
  };
  const visible =
    filter === "likes" ? reactions.filter((reaction) => reaction.kind === "like") : reactions;

  function selectFilter(next: CommentReactionsFilter) {
    if (controlledFilter === undefined) setInternalFilter(next);
    onFilterChange?.(next);
  }

  function handleKeyDown(event: KeyboardEvent<HTMLElement>) {
    if (event.key === "Escape" && onClose) {
      event.stopPropagation();
      onClose();
    }
  }

  return (
    <section
      aria-label={label}
      aria-labelledby={label ? undefined : titleId}
      className={cn(
        "motion-fade flex w-full max-w-[344px] flex-col gap-(--spacing-sm) rounded-xl border border-border bg-card p-(--spacing-md) text-card-foreground shadow-md",
        className,
      )}
      data-slot="comment-reactions"
      data-state={state}
      onKeyDown={handleKeyDown}
    >
      <header className="flex items-center justify-between gap-(--spacing-s)">
        <Typography
          as="h2"
          className="text-2xl leading-[29px] font-semibold text-foreground"
          id={titleId}
          variant="inherit"
        >
          {title}
        </Typography>
        {onClose ? (
          <Button
            aria-label="Close reactions"
            onClick={onClose}
            presentation="icon"
            size="sm"
            variant="ghost"
          >
            <X />
          </Button>
        ) : null}
      </header>

      {state === "ready" ? (
        <>
          <ReactionFilters counts={counts} filter={filter} onSelect={selectFilter} />
          <span className="sr-only" role="status">
            {`${visible.length} ${visible.length === 1 ? "reaction" : "reactions"} shown`}
          </span>
          {visible.length === 0 ? (
            <Typography
              as="p"
              className="py-(--spacing-lg) text-center text-sm text-muted-foreground"
              variant="inherit"
            >
              {filter === "likes" ? "No likes yet" : "No reactions yet"}
            </Typography>
          ) : (
            <ul className="flex flex-col gap-(--spacing-xs)">
              {visible.map((reaction) => (
                <li key={reaction.id}>
                  <ActivityItem
                    avatarSrc={reaction.avatarSrc}
                    initials={reaction.initials}
                    state="read"
                    time="Liked this comment"
                    title={reaction.name}
                  />
                </li>
              ))}
            </ul>
          )}
        </>
      ) : null}

      {state === "loading" ? (
        <div role="status">
          <span className="sr-only">Loading reactions</span>
          <div aria-hidden="true" className="flex flex-col gap-(--spacing-xs)">
            <ActivityItemLoading />
            <ActivityItemLoading />
            <ActivityItemLoading />
          </div>
        </div>
      ) : null}

      {state === "error" ? (
        <div
          className="flex flex-col items-center gap-(--spacing-s) py-(--spacing-lg) text-center"
          role="alert"
        >
          <Typography as="p" className="text-sm text-muted-foreground" variant="inherit">
            Could not load reactions.
          </Typography>
          {onRetry ? (
            <Button onClick={onRetry} size="sm" variant="outline">
              Try again
            </Button>
          ) : null}
        </div>
      ) : null}
    </section>
  );
}
