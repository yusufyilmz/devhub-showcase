"use client";

import { useId } from "react";

import { Sparkles } from "lucide-react";

import { Button } from "../../../actions/button";
import { ChatComposer } from "../../../chat/chat-composer/ChatComposer";
import type { ChatComposerOptions } from "../../../chat/types";

export type AIPromptStarterProps = Pick<
  ChatComposerOptions,
  "busy" | "disabled" | "onChange" | "onStop" | "onSubmit" | "placeholder" | "value"
> & {
  title: string;
  badgeLabel: string;
  hint?: ChatComposerOptions["hint"];
  suggestionsLabel: string;
  suggestions: readonly { id: string; label: string; prompt: string }[];
};

export function AIPromptStarter({
  badgeLabel,
  hint,
  suggestions,
  suggestionsLabel,
  title,
  ...composer
}: AIPromptStarterProps) {
  const headingId = useId();
  return (
    <section
      aria-labelledby={headingId}
      className="@container mx-auto grid w-full max-w-[45rem] min-w-0 gap-md"
      data-section-type="ai-prompt-starter"
    >
      <h2
        className="text-center text-[clamp(1.75rem,4cqi,2.5rem)] leading-tight font-semibold text-balance"
        id={headingId}
      >
        {title}
      </h2>
      <ChatComposer
        {...composer}
        badge={
          <>
            <Sparkles aria-hidden="true" /> {badgeLabel}
          </>
        }
        hint={hint}
        layout="stacked"
      />
      {suggestions.length > 0 && (
        <fieldset className="flex min-w-0 flex-wrap gap-xs">
          <legend className="sr-only">{suggestionsLabel}</legend>
          {suggestions.map(({ id, label, prompt }) => (
            <Button
              aria-pressed={composer.value === prompt}
              className="h-auto min-h-8 max-w-full rounded-full px-2 py-0.5 text-xs leading-snug whitespace-normal text-muted-foreground"
              disabled={composer.disabled || composer.busy}
              key={id}
              onClick={() => composer.onChange(prompt)}
              size="sm"
              type="button"
              variant="outline"
            >
              {label}
            </Button>
          ))}
        </fieldset>
      )}
    </section>
  );
}
