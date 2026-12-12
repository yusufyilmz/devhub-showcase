"use client";

import { type ComponentProps, type KeyboardEvent, type ReactNode, useRef } from "react";

import { cn } from "cn";

import { Button } from "../../actions/button";
import { Toast } from "../../feedback/toast";
import { Textarea } from "../../forms/textarea";
import { ChatContextBadge } from "../chat-context-badge";

export type AIComposerStatus = "idle" | "typing" | "generating" | "error";

export type AIComposerProps = Omit<ComponentProps<"div">, "onChange" | "children"> & {
  value: string;
  onChange: (value: string) => void;
  /** Called with Enter or a click on Send when there is a prompt and no request is running. */
  onSubmit: () => void;
  status?: AIComposerStatus;
  placeholder?: string;
  /** Name of the context the prompt is for, such as "Studio". */
  scope?: ReactNode;
  /** Line that says what happens to the result, such as "Preview mode · nothing is published". */
  footnote?: ReactNode;
  /** Shown when the last request failed. The prompt stays in the field. */
  errorMessage?: ReactNode;
  onRetry?: () => void;
  /** Example prompts shown while the field is empty and the assistant is idle. */
  prompts?: readonly string[];
  onPickPrompt?: (prompt: string) => void;
  maxLength?: number;
};

/**
 * A prompt box for drafting content with the assistant. It shows what is being generated,
 * keeps the prompt when a request fails, and never publishes on its own.
 */
export function AIComposer({
  value,
  onChange,
  onSubmit,
  status = "idle",
  placeholder = "What would you like to create?",
  scope = "Studio",
  footnote = "Preview mode · nothing is published",
  errorMessage = "The request failed. Your prompt is saved.",
  onRetry,
  prompts = [],
  onPickPrompt,
  maxLength = 2000,
  className,
  ...props
}: AIComposerProps) {
  const field = useRef<HTMLTextAreaElement>(null);
  function focusPrompt() {
    field.current?.focus({ preventScroll: true });
  }
  const busy = status === "generating";
  const canSubmit = value.trim().length > 0 && !busy;

  const handleKeyDown = (event: KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key !== "Enter" || event.shiftKey || event.nativeEvent.isComposing) return;
    event.preventDefault();
    if (canSubmit) onSubmit();
  };

  return (
    <div
      className={cn(
        "flex flex-col gap-3 rounded-3xl border border-border bg-card p-4 shadow-xs has-[textarea:focus-visible]:border-ring has-[textarea:focus-visible]:ring-[3px] has-[textarea:focus-visible]:ring-ring/50 motion-safe:transition-[border-color,box-shadow] motion-safe:duration-150",
        className,
      )}
      data-slot="ai-composer"
      data-state={status}
      {...props}
    >
      <Textarea
        aria-label="Prompt"
        className="field-sizing-content max-h-48 min-h-10 w-full resize-none bg-transparent px-1 text-base leading-6 text-foreground outline-none placeholder:text-muted-foreground disabled:opacity-60"
        maxLength={maxLength}
        onChange={(event) => {
          if (!busy) onChange(event.target.value);
        }}
        onKeyDown={handleKeyDown}
        placeholder={placeholder}
        readOnly={busy}
        ref={field}
        rows={2}
        unstyled
        value={value}
      />
      {value.length === 0 && status === "idle" && prompts.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {prompts.map((prompt) => (
            <Button
              key={prompt}
              onClick={() => {
                focusPrompt();
                onPickPrompt?.(prompt);
              }}
              size="xs"
              type="button"
              variant="outline"
            >
              {prompt}
            </Button>
          ))}
        </div>
      )}
      {status === "error" && (
        <div className="flex flex-col items-start gap-2">
          <Toast description={errorMessage} title="Request failed" type="danger" />
          {onRetry && (
            <Button
              onClick={() => {
                focusPrompt();
                onRetry();
              }}
              size="xs"
              type="button"
              variant="outline"
            >
              Retry
            </Button>
          )}
        </div>
      )}
      <div className="flex items-center justify-between gap-3">
        <div className="flex min-w-0 items-center gap-2">
          <ChatContextBadge label={scope} />
          <span className="truncate text-xs text-muted-foreground">
            {busy ? <span role="status">Generating…</span> : footnote}
          </span>
        </div>
        <Button
          disabled={!canSubmit}
          onClick={() => {
            focusPrompt();
            onSubmit();
          }}
          size="sm"
          type="button"
          variant={canSubmit ? "default" : "ghost"}
        >
          Send
        </Button>
      </div>
    </div>
  );
}
