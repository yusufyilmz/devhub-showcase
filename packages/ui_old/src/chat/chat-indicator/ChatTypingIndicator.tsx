"use client";

import { cn } from "cn";

import { Typography } from "../../display";
import { Flex, FlexRow } from "../../layout";
import {
  chatTypingIndicatorInlineStyle1,
  chatTypingIndicatorInlineStyle2,
  chatTypingIndicatorStyles,
} from "../styles";
import type { ChatTypingIndicatorProps } from "../types";

export function ChatTypingIndicator({
  users,
  isVisible = true,
  label,
  className,
}: ChatTypingIndicatorProps) {
  if (!isVisible || users.length === 0) return null;

  return (
    <Flex
      className={cn(chatTypingIndicatorStyles.chatTypingIndicator, className)}
      fullWidth
      role="status"
    >
      <Flex className={chatTypingIndicatorStyles.element1} fullWidth>
        {/* Subtle background pattern */}
        <div aria-hidden="true" className={chatTypingIndicatorStyles.element2} />
        <FlexRow align="center" className={chatTypingIndicatorStyles.element3} gap="sm">
          <FlexRow aria-hidden="true" gap="xs">
            <Flex
              className={chatTypingIndicatorStyles.element4}
              height="xs"
              radius="full"
              width="xs"
            />
            <Flex
              className={chatTypingIndicatorStyles.element5}
              height="xs"
              radius="full"
              style={chatTypingIndicatorInlineStyle1}
              width="xs"
            />
            <Flex
              className={chatTypingIndicatorStyles.element6}
              height="xs"
              radius="full"
              style={chatTypingIndicatorInlineStyle2}
              width="xs"
            />
          </FlexRow>
          <Typography className={chatTypingIndicatorStyles.element7} variant="body2">
            {label ??
              (users.length === 1
                ? `${users[0]} is typing...`
                : `${users.length} people are typing...`)}
          </Typography>
        </FlexRow>
      </Flex>
    </Flex>
  );
}

export type { ChatTypingIndicatorProps } from "../types";
