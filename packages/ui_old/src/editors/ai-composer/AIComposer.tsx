"use client";

import type { ReactNode } from "react";

import { cn } from "cn";
import { PenLine } from "lucide-react";

import { Button } from "../../actions/button";
import { StudioButton } from "../../actions/studio-button";
import { Chip } from "../../feedback/tag";
import { Textarea } from "../../forms/textarea";

export type AISuggestionCardProps = {
  className?: string;
  description: string;
  icon?: ReactNode;
  onSelect?: () => void;
  title: string;
};

/** Reusable starter prompt. */
export function AISuggestionCard({
  className,
  description,
  icon,
  onSelect,
  title,
}: AISuggestionCardProps) {
  return (
    <StudioButton
      className={cn(
        "flex min-h-[109px] w-[220px] max-w-full flex-col items-start gap-2 rounded-md border border-border bg-card p-3.5 text-left outline-none transition-colors hover:bg-muted focus-visible:ring-[3px] focus-visible:ring-ring/50",
        className,
      )}
      data-slot="ai-suggestion-card"
      onClick={onSelect}
      type="button"
      variant="unstyled"
    >
      <span className="text-primary">{icon ?? <PenLine className="size-[18px]" />}</span>
      <span className="text-sm leading-tight font-semibold text-foreground">{title}</span>
      <span className="text-xs text-muted-foreground">{description}</span>
    </StudioButton>
  );
}

export type AIComposerProps = {
  className?: string;
  contexts: string[];
  errorMessage?: string;
  note?: string;
  onContextChange?: (context: string) => void;
  onRetry?: () => void;
  onSubmit?: (prompt: string) => void;
  onValueChange?: (value: string) => void;
  selectedContext: string;
  state?: "idle" | "typing" | "generating" | "error";
  value: string;
};

/** Studio prompt composer: prompt, context chips and send, with generation and retry states. */
export function AIComposer({
  className,
  contexts,
  errorMessage = "Something went wrong. Your prompt was kept.",
  note = "Preview mode · nothing is published",
  onContextChange,
  onRetry,
  onSubmit,
  onValueChange,
  selectedContext,
  state = "idle",
  value,
}: AIComposerProps) {
  const generating = state === "generating";
  return (
    <form
      aria-busy={generating || undefined}
      className={cn("flex flex-col gap-3.5 rounded-md border border-border bg-card p-4", className)}
      data-slot="ai-composer"
      data-state={state}
      onSubmit={(event) => {
        event.preventDefault();
        if (value.trim() && !generating) onSubmit?.(value.trim());
      }}
    >
      <Textarea
        aria-label="Prompt"
        disabled={generating}
        onChange={(event) => onValueChange?.(event.target.value)}
        placeholder="Tell the Studio what you need"
        value={value}
      />
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          {contexts.map((context) => (
            <Chip
              key={context}
              label={context}
              onClick={() => onContextChange?.(context)}
              selected={context === selectedContext}
            />
          ))}
        </div>
        <Button disabled={generating || !value.trim()} size="sm" type="submit">
          {generating ? "Generating…" : "Send"}
        </Button>
      </div>
      {state === "error" ? (
        <p className="flex items-center gap-2 text-xs text-destructive" role="alert">
          {errorMessage}
          {onRetry ? (
            <Button onClick={onRetry} size="sm" type="button" variant="outline">
              Retry
            </Button>
          ) : null}
        </p>
      ) : (
        <p className="text-xs text-muted-foreground" role="status">
          {note}
        </p>
      )}
    </form>
  );
}
