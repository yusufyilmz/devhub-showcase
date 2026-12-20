"use client";

import { type KeyboardEvent, type ReactNode, type RefObject, useRef, useState } from "react";

import { ArrowUp, Square } from "lucide-react";

import { Button } from "../../actions/button";
import { Input } from "../../forms/input";
import { cn } from "../../styles/cn";
import { AgentAvatar, type AgentAvatarActivity, type AgentAvatarAgent } from "../agent-avatar";

export type ChatInputProps = {
  value: string;
  onChange: (value: string) => void;
  onSubmit: () => void;
  onStop?: () => void;
  busy?: boolean;
  disabled?: boolean;
  layout?: "inline" | "stacked";
  /** A context badge beside the send action in the stacked layout. */
  badge?: ReactNode;
  /** A keyboard hint beside Send on pointer devices. Hidden while generating. */
  hint?: ReactNode;
  controls?: ReactNode;
  /** Optional assistant avatar. Guide, docking and workflow actions belong to the host. */
  companion?: { agent: AgentAvatarAgent; activity?: AgentAvatarActivity };
  /** Lets the host return focus to the draft after choosing a starter. */
  inputRef?: RefObject<HTMLTextAreaElement | null>;
  maxLength?: number;
  placeholder?: string;
  label?: string;
  sendLabel?: string;
  stopLabel?: string;
  className?: string;
};

function companionActivity(
  activity: AgentAvatarActivity,
  focused: boolean,
  busy: boolean,
): AgentAvatarActivity {
  if (busy) return activity === "writing" ? "writing" : "thinking";
  return focused ? "listening" : activity;
}

function ChatInputActions({
  stacked,
  badge,
  controls,
  hint,
  busy,
  canSend,
  onStop,
  sendLabel,
  stopLabel,
}: Pick<ChatInputProps, "badge" | "controls" | "hint" | "onStop"> & {
  stacked: boolean;
  busy: boolean;
  canSend: boolean;
  sendLabel: string;
  stopLabel: string;
}) {
  const toolbarBadge = stacked ? badge : undefined;
  const showHint = stacked && hint && !busy;
  return (
    <div className={cn("ms-auto flex min-w-0 items-end gap-2", stacked && "ms-0")}>
      {(toolbarBadge || controls) && (
        <div className="flex min-w-0 flex-1 flex-wrap items-center gap-2">
          {toolbarBadge}
          {controls}
        </div>
      )}
      {showHint && (
        <span className="ms-auto self-center text-xs text-muted-foreground [@media(hover:none)]:hidden [&_kbd]:font-sans [&_kbd]:font-semibold [&_kbd]:text-foreground">
          {hint}
        </span>
      )}
      <Button
        aria-label={busy ? stopLabel : sendLabel}
        className={cn(
          "ms-auto [@media(hover:none)]:size-11 motion-reduce:transition-none",
          stacked && "size-[39px] @max-[600px]/composer:size-11",
        )}
        disabled={busy ? !onStop : !canSend}
        onClick={(event) => {
          if (!busy) return;
          // Stopping can turn this button back into a submitter during the same click.
          event.preventDefault();
          onStop?.();
        }}
        size={stacked ? "icon-lg" : "icon"}
        type={busy ? "button" : "submit"}
      >
        {busy ? <Square aria-hidden="true" /> : <ArrowUp aria-hidden="true" />}
      </Button>
    </div>
  );
}

/** A controlled draft and send/stop action. The host owns messages and request state. */
export function ChatInput({
  value,
  onChange,
  onSubmit,
  onStop,
  busy = false,
  disabled = false,
  layout = "inline",
  badge,
  hint,
  controls,
  companion,
  inputRef,
  maxLength = 4000,
  placeholder = "Ask Studio to help with your portfolio…",
  label = "Your message",
  sendLabel = "Send message",
  stopLabel = "Stop generating",
  className,
}: ChatInputProps) {
  const localRef = useRef<HTMLTextAreaElement>(null);
  const field = inputRef ?? localRef;
  const [focused, setFocused] = useState(false);
  const stacked = layout === "stacked";
  const canSend = !busy && !disabled && value.trim().length > 0;
  const activity = companionActivity(companion?.activity ?? "idle", focused, busy);
  const inlineControls = !stacked && controls;

  function submit() {
    if (!canSend) return;
    field.current?.focus({ preventScroll: true });
    onSubmit();
  }

  function handleKeyDown(event: KeyboardEvent<HTMLTextAreaElement>) {
    if (event.key !== "Enter" || event.shiftKey || event.nativeEvent.isComposing) return;
    event.preventDefault();
    submit();
  }

  return (
    <div className={cn("flex w-full min-w-0 items-end gap-2", className)} data-slot="chat-input">
      {companion && (
        <AgentAvatar
          activity={activity}
          agent={companion.agent}
          className="hidden size-11 shrink-0 sm:block"
        />
      )}
      <form
        className={cn(
          "relative flex min-w-0 flex-1 items-end gap-2 rounded-2xl border-(length:--motion-border-outset) border-border bg-card p-2 shadow-md [--motion-border-outset:1px] focus-within:border-ring motion-safe:transition-colors motion-safe:duration-150",
          stacked &&
            "@container/composer flex-col items-stretch gap-[9px] rounded-3xl border-transparent px-[15px] pt-3.5 pb-[13px] [--motion-border-outset:2px] focus-within:ring-2 focus-within:ring-ring/50",
          inlineControls && "flex-wrap",
        )}
        data-busy={busy || undefined}
        data-effect-border="shimmer"
        data-layout={layout}
        onSubmit={(event) => {
          event.preventDefault();
          submit();
        }}
      >
        <Input
          aria-label={label}
          className={cn(
            "min-h-6 min-w-0 flex-1 resize-none bg-transparent px-1 text-base leading-6 text-foreground outline-none placeholder:text-muted-foreground disabled:cursor-not-allowed disabled:opacity-60",
            stacked && "min-h-13 w-full flex-none text-sm leading-6",
            inlineControls && "basis-full",
          )}
          disabled={disabled}
          maxLength={maxLength}
          onBlur={() => setFocused(false)}
          onChange={(event) => {
            if (!busy && !disabled) onChange(event.currentTarget.value);
          }}
          onFocus={() => setFocused(true)}
          onKeyDown={handleKeyDown}
          placeholder={placeholder}
          readOnly={busy}
          ref={field}
          rows={3}
          textarea
          unstyled
          value={value}
        />
        <ChatInputActions
          badge={badge}
          busy={busy}
          canSend={canSend}
          controls={controls}
          hint={hint}
          onStop={
            onStop &&
            (() => {
              field.current?.focus({ preventScroll: true });
              onStop();
            })
          }
          sendLabel={sendLabel}
          stacked={stacked}
          stopLabel={stopLabel}
        />
      </form>
    </div>
  );
}
