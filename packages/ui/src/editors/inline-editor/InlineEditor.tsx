"use client";

import { type FormEvent, useId } from "react";

import { cn } from "cn";

import { Button } from "../../actions/button";
import { Input } from "../../forms/input";
import { Label } from "../../forms/label";
import { Typography } from "../../typography/typography";

export type InlineEditorProps = {
  label: string;
  value: string;
  state: "selected" | "editing" | "read-only";
  draft?: string;
  error?: string;
  pending?: boolean;
  onEdit?: () => void;
  onDraftChange?: (value: string) => void;
  onSave?: (value: string) => void;
  onCancel?: () => void;
  className?: string;
};

export function InlineEditor({
  label,
  value,
  state,
  draft = value,
  error,
  pending,
  onEdit,
  onDraftChange,
  onSave,
  onCancel,
  className,
}: InlineEditorProps) {
  const id = useId();
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!pending) onSave?.(draft);
  }
  if (state !== "editing") {
    return (
      <div
        className={cn(
          "flex min-w-0 items-center justify-between gap-sm rounded-lg border border-border bg-card p-sm",
          className,
        )}
        data-slot="inline-editor"
        data-state={state}
      >
        <Typography as="p" className="min-w-0 text-sm wrap-anywhere" variant="inherit">
          {value}
        </Typography>
        {state === "selected" && onEdit && (
          <Button
            aria-label={`Edit ${label}`}
            onClick={onEdit}
            size="sm"
            type="button"
            variant="ghost"
          >
            Edit
          </Button>
        )}
      </div>
    );
  }
  return (
    <form
      className={cn("grid min-w-0 gap-s rounded-lg border border-border bg-card p-sm", className)}
      data-slot="inline-editor"
      data-state={state}
      onSubmit={submit}
    >
      <Label className="text-sm font-medium" htmlFor={id} unstyled>
        {label}
      </Label>
      <Input
        aria-describedby={error ? `${id}-error` : undefined}
        aria-invalid={Boolean(error) || undefined}
        id={id}
        onChange={(event) => onDraftChange?.(event.target.value)}
        readOnly={pending || !onDraftChange}
        value={draft}
      />
      {error && (
        <Typography
          as="p"
          className="text-sm text-destructive-text"
          id={`${id}-error`}
          role="alert"
          variant="inherit"
        >
          {error}
        </Typography>
      )}
      <div className="flex flex-wrap gap-s">
        <Button disabled={pending || !onSave} size="sm" type="submit">
          {pending ? "Saving…" : "Save"}
        </Button>
        {onCancel && (
          <Button disabled={pending} onClick={onCancel} size="sm" type="button" variant="outline">
            Cancel
          </Button>
        )}
      </div>
    </form>
  );
}
