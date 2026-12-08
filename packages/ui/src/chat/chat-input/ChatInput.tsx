"use client";

import type * as React from "react";

import { cn } from "cn";

import { Button } from "../../actions/button";
import { Typography } from "../../display/typography";
import { TextField } from "../../forms/text-field";
import { FlexCol, FlexRow } from "../../layout/flex";
import { chatInputStyles } from "../styles";
import type { ChatInputProps } from "../types";

export function ChatInput({
  value,
  onChange,
  onSend,
  onKeyPress,
  placeholder = "Type a message...",
  maxLength = 1000,
  disabled = false,
  showCharacterCount = true,
  showClearButton = true,
  onClear,
  fullWidth,
  className,
}: ChatInputProps) {
  const canSend = value.trim().length > 0 && !disabled;

  const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key !== "Enter" || event.shiftKey || event.nativeEvent.isComposing) return;
    if (event.defaultPrevented) return;
    event.preventDefault();
    onKeyPress?.(event);
    if (canSend) onSend();
  };

  const handleClear = () => {
    onChange("");
    onClear?.();
  };

  return (
    <div
      className={cn(chatInputStyles.chatInput, fullWidth && chatInputStyles.chatInput2, className)}
    >
      {/* Subtle background pattern */}
      <div className={chatInputStyles.element1} />
      <FlexCol className={chatInputStyles.element2} gap="sm">
        <FlexRow align="end" gap="sm">
          <TextField
            aria-label="Message"
            className={chatInputStyles.element3}
            disabled={disabled}
            fullWidth
            maxLength={maxLength}
            onChange={(e) => onChange(e.target.value)}
            onKeyDown={handleKeyDown}
            onKeyPress={onKeyPress}
            placeholder={placeholder}
            value={value}
          />
          <Button
            className={chatInputStyles.element4}
            disabled={!canSend}
            onClick={onSend}
            size="lg"
            type="button"
          >
            <Typography className={chatInputStyles.element5} variant="body2">
              Send
            </Typography>
          </Button>
        </FlexRow>

        {value && (
          <FlexRow align="center" justify="between">
            {showCharacterCount && (
              <Typography className={chatInputStyles.element6} variant="caption">
                {value.length}/{maxLength}
              </Typography>
            )}
            {showClearButton && (
              <FlexRow gap="xs">
                <Button
                  className={chatInputStyles.element7}
                  disabled={disabled}
                  onClick={handleClear}
                  size="sm"
                  type="button"
                  variant="ghost"
                >
                  <Typography variant="caption">Clear</Typography>
                </Button>
              </FlexRow>
            )}
          </FlexRow>
        )}
      </FlexCol>
    </div>
  );
}

export type { ChatInputProps } from "../types";
