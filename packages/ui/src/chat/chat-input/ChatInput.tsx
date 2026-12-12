"use client";

import { type ComponentProps, type KeyboardEvent, useRef } from "react";

import { cn } from "cn";

import { Button } from "../../actions/button";
import { Textarea } from "../../forms/textarea";

export type ChatInputProps = Omit<ComponentProps<"div">, "onChange" | "children"> & {
  value: string;
  onChange: (value: string) => void;
  /** Called with Enter, or with a click on Send, when there is text to send. */
  onSend: () => void;
  /** Called after the text is cleared with the Clear button. */
  onClear?: () => void;
  placeholder?: string;
  /** Longest message allowed. The counter shows `length/maxLength` once there is text. */
  maxLength?: number;
  disabled?: boolean;
  /** Accessible name of the message field. */
  label?: string;
};

/**
 * The message field of an assistant. Enter sends the message, Shift+Enter starts a new line
 * and the field grows with its text. Send stays muted until there is text to send.
 */
export function ChatInput({
  value,
  onChange,
  onSend,
  onClear,
  placeholder = "Type a message...",
  maxLength = 1000,
  disabled = false,
  label = "Message",
  className,
  ...props
}: ChatInputProps) {
  const field = useRef<HTMLTextAreaElement>(null);
  const hasText = value.trim().length > 0;
  const canSend = hasText && !disabled;
  const hasValue = value.length > 0;
  const state = disabled ? "disabled" : hasValue ? "filled" : "empty";

  const handleKeyDown = (event: KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key !== "Enter" || event.shiftKey || event.nativeEvent.isComposing) return;
    event.preventDefault();
    if (canSend) onSend();
  };

  const handleClear = () => {
    field.current?.focus({ preventScroll: true });
    onChange("");
    onClear?.();
  };

  return (
    <div
      className={cn(
        "flex flex-col gap-1.5 rounded-2xl border border-border bg-card/90 p-2.5 shadow-xs backdrop-blur-md has-[textarea:focus-visible]:border-ring has-[textarea:focus-visible]:ring-[3px] has-[textarea:focus-visible]:ring-ring/50 motion-safe:transition-[border-color,box-shadow] motion-safe:duration-150",
        className,
      )}
      data-slot="chat-input"
      data-state={state}
      {...props}
    >
      <div className="flex items-end gap-2">
        <Textarea
          aria-label={label}
          className="field-sizing-content max-h-40 min-h-6 min-w-0 flex-1 resize-none bg-transparent px-1 py-0.5 text-base leading-6 text-foreground outline-none placeholder:text-muted-foreground disabled:cursor-not-allowed disabled:opacity-60"
          disabled={disabled}
          maxLength={maxLength}
          onChange={(event) => onChange(event.target.value)}
          onKeyDown={handleKeyDown}
          placeholder={placeholder}
          ref={field}
          rows={1}
          unstyled
          value={value}
        />
        <Button
          className={cn("shrink-0", !canSend && "bg-muted text-muted-foreground hover:bg-muted")}
          disabled={!canSend}
          onClick={() => {
            field.current?.focus({ preventScroll: true });
            onSend();
          }}
          size="sm"
          type="button"
          variant={canSend ? "default" : "ghost"}
        >
          Send
        </Button>
      </div>
      {hasValue && (
        <div className="flex items-center justify-between gap-2 px-1">
          <span className="text-xs text-muted-foreground tabular-nums">
            {value.length}/{maxLength}
          </span>
          <Button disabled={disabled} onClick={handleClear} size="xs" type="button" variant="ghost">
            Clear
          </Button>
        </div>
      )}
    </div>
  );
}
