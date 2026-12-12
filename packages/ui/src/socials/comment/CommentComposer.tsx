"use client";

import { type FormEvent, useId, useState } from "react";

import { cn } from "cn";
import { ImagePlus, Send, Smile } from "lucide-react";

import { Button } from "../../actions/button";
import { Avatar } from "../../feedback/avatar";
import { Input } from "../../forms/input";
import { Typography } from "../../typography/typography";

export type CommentComposerProps = {
  className?: string;
  /** Current user's profile image. Initials show when it is missing. */
  avatarSrc?: string;
  /** Short initials for the avatar fallback. */
  initials?: string;
  /** Narrow layout: hides the emoji button and tightens the row. */
  compact?: boolean;
  /** Controlled text. Leave it out to let the composer keep its own text. */
  value?: string;
  /** Starting text for an uncontrolled composer. */
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  /** Receives the trimmed text. Empty or submitting composers do not submit. */
  onSubmit?: (value: string) => void;
  /** Shows the emoji button when provided. */
  onAddEmoji?: () => void;
  /** Shows the media button when provided. */
  onAddMedia?: () => void;
  /** True while the host saves the comment. Blocks submit and announces the wait. */
  submitting?: boolean;
  /** Shown under the field when the host could not save the comment. */
  error?: string;
  placeholder?: string;
};

/**
 * The row where the signed-in user writes a comment. Empty text cannot be posted.
 * The host owns saving: it passes `submitting` while saving and `error` on failure.
 */
export function CommentComposer({
  className,
  avatarSrc,
  initials = "",
  compact = false,
  value: controlledValue,
  defaultValue = "",
  onValueChange,
  onSubmit,
  onAddEmoji,
  onAddMedia,
  submitting = false,
  error,
  placeholder = "Write a comment...",
}: CommentComposerProps) {
  const [internalValue, setInternalValue] = useState(defaultValue);
  const isControlled = controlledValue !== undefined;
  const value = isControlled ? controlledValue : internalValue;
  const trimmed = value.trim();
  const canSubmit = Boolean(onSubmit) && trimmed.length > 0 && !submitting;
  const errorId = useId();
  const showEmoji = !compact && onAddEmoji !== undefined;

  function setValue(next: string) {
    if (!isControlled) setInternalValue(next);
    onValueChange?.(next);
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!canSubmit) return;
    onSubmit?.(trimmed);
    if (!isControlled) setInternalValue("");
  }

  return (
    <form
      aria-busy={submitting || undefined}
      className={cn("flex w-full flex-col gap-(--spacing-xs)", className)}
      data-slot="comment-composer"
      data-state={submitting ? "submitting" : "idle"}
      onSubmit={handleSubmit}
    >
      <div className="flex items-center gap-(--spacing-s) px-(--spacing-s)">
        <Avatar alt="" initials={initials} src={avatarSrc} />
        <Input
          aria-describedby={error ? errorId : undefined}
          aria-invalid={error ? true : undefined}
          aria-label="Write a comment"
          className="min-w-0 flex-1"
          name="comment"
          onChange={(event) => setValue(event.target.value)}
          placeholder={placeholder}
          readOnly={submitting}
          type="text"
          value={value}
        />
        <div className="flex shrink-0 items-center">
          {showEmoji ? (
            <Button
              aria-label="Add emoji"
              disabled={submitting}
              onClick={onAddEmoji}
              presentation="icon"
              type="button"
              variant="ghost"
            >
              <Smile />
            </Button>
          ) : null}
          {onAddMedia ? (
            <Button
              aria-label="Add media"
              disabled={submitting}
              onClick={onAddMedia}
              presentation="icon"
              type="button"
              variant="ghost"
            >
              <ImagePlus />
            </Button>
          ) : null}
          <Button
            aria-label="Post comment"
            className="bg-muted"
            disabled={!canSubmit}
            loading={submitting}
            loadingLabel="Posting comment"
            size="icon-lg"
            type="submit"
            variant="ghost"
          >
            <Send />
          </Button>
        </div>
      </div>
      {error ? (
        <Typography
          as="p"
          className="px-(--spacing-s) pl-[48px] text-sm text-destructive-text"
          id={errorId}
          role="alert"
          variant="inherit"
        >
          {error}
        </Typography>
      ) : null}
    </form>
  );
}
