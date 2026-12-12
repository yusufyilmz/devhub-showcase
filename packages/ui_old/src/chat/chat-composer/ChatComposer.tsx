"use client";

import "../studio-chat.css";

import { type FormEvent, type KeyboardEvent, type ReactNode, useId, useState } from "react";

import { cn } from "cn";
import { ArrowUp, Square } from "lucide-react";

import { Button } from "../../actions/button";
import { Label as LibraryLabel } from "../../forms/label";
import { Textarea } from "../../forms/textarea";
import { AgentCompanion } from "../agent-companion/AgentCompanion";
import { chatComposerStyles } from "../styles";
import type { ChatComposerOptions } from "../types";

function composerActivity(
  busy: boolean,
  focused: boolean,
  activity: ChatComposerOptions["companion"],
) {
  if (busy) return activity?.activity === "writing" ? "writing" : "thinking";
  if (focused) return "listening";
  return activity?.activity ?? "idle";
}

function SendButton({
  busy,
  className,
  disabled,
  onStop,
}: {
  busy: boolean;
  className: string;
  disabled: boolean;
  onStop?: () => void;
}) {
  return (
    <Button
      aria-label={busy ? "Stop generating" : "Send message"}
      className={className}
      disabled={busy ? !onStop : disabled}
      onClick={busy ? onStop : undefined}
      type={busy ? "button" : "submit"}
    >
      {busy ? <Square aria-hidden="true" size={16} /> : <ArrowUp aria-hidden="true" size={20} />}
    </Button>
  );
}

/** Stacked layout: badge and extra controls at the start, hint and send at the end. */
function StackedToolbar({
  badge,
  controls,
  hint,
  send,
}: Pick<ChatComposerOptions, "badge" | "controls" | "hint"> & { send: ReactNode }) {
  return (
    <div className={chatComposerStyles.toolbar}>
      <div className={chatComposerStyles.toolbarStart}>
        {badge && <span className={chatComposerStyles.badge}>{badge}</span>}
        {controls}
      </div>
      <div className={chatComposerStyles.toolbarEnd}>
        {hint && <span className={chatComposerStyles.hint}>{hint}</span>}
        {send}
      </div>
    </div>
  );
}

function InlineControls({ controls, send }: { controls?: ReactNode; send: ReactNode }) {
  return (
    <>
      {controls && (
        <div className="studio-chat-composer-controls [display:flex] [flex-wrap:wrap] [gap:var(--spacing-xs)] [align-items:center] [min-width:0]">
          {controls}
        </div>
      )}
      {send}
    </>
  );
}

export function ChatComposer({
  badge,
  companion,
  controls,
  hint,
  layout = "inline",
  maxLength = 4000,
  value,
  onChange,
  onSubmit,
  busy = false,
  disabled = false,
  onStop,
  placeholder = "Ask Studio to help with your portfolio…",
}: ChatComposerOptions) {
  const id = useId();
  const [focused, setFocused] = useState(false);
  const activity = composerActivity(busy, focused, companion);
  const stacked = layout === "stacked";
  const submit = () => {
    if (!busy && !disabled && value.trim()) onSubmit();
  };
  const send = (
    <SendButton
      busy={busy}
      className={stacked ? chatComposerStyles.stackedSend : chatComposerStyles.element3}
      disabled={disabled || !value.trim()}
      onStop={onStop}
    />
  );
  return (
    <div className={companion ? "studio-chat-composer-row" : undefined}>
      {companion && (
        <AgentCompanion
          activity={activity}
          agent={companion.agent}
          label="Assistant"
          placement="composer"
        />
      )}
      <form
        className={stacked ? chatComposerStyles.stacked : chatComposerStyles.element1}
        data-busy={busy || undefined}
        data-has-controls={controls && !stacked ? true : undefined}
        onSubmit={(event: FormEvent) => {
          event.preventDefault();
          submit();
        }}
      >
        <LibraryLabel className={chatComposerStyles.element2} htmlFor={id}>
          Your message
        </LibraryLabel>
        <Textarea
          className={cn(stacked && chatComposerStyles.stackedInput)}
          disabled={busy}
          id={id}
          maxLength={maxLength}
          onBlur={() => setFocused(false)}
          onChange={(event) => onChange(event.target.value)}
          onFocus={() => setFocused(true)}
          onKeyDown={(event: KeyboardEvent<HTMLTextAreaElement>) => {
            if (event.key === "Enter" && !event.shiftKey && !event.nativeEvent.isComposing) {
              event.preventDefault();
              submit();
            }
          }}
          placeholder={placeholder}
          rows={stacked ? 2 : 1}
          value={value}
        />
        {stacked ? (
          <StackedToolbar badge={badge} controls={controls} hint={hint} send={send} />
        ) : (
          <InlineControls controls={controls} send={send} />
        )}
      </form>
    </div>
  );
}
