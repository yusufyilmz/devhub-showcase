"use client";

import type { ReactNode } from "react";

import { cn } from "cn";

import { ChatTyping } from "../../../chat/assistant-chat/chat-typing";
import { ChatBubble } from "../../../chat/chat-bubble";
import { ChatWindow, type ChatWindowProps } from "../../../chat/chat-window";
import { Badge } from "../../../core/badge";
import { ChatWelcome, type ChatWelcomeProps } from "../chat-welcome/ChatWelcome";

export type AssistantConversationMessage = {
  id: string | number;
  role: "user" | "assistant";
  text: ReactNode;
};

export type AssistantConversationProps = {
  label: string;
  contextLabel: string;
  /** Supply messages only after the owner context has been authorized by the consumer. */
  messages: readonly AssistantConversationMessage[];
  welcome?: Pick<ChatWelcomeProps, "content" | "visitorName" | "locale">;
  composer: ChatWindowProps["composer"];
  typing?: boolean;
  typingLabel?: string;
  note?: ReactNode;
};

export function AssistantConversation({
  composer,
  contextLabel,
  label,
  messages,
  welcome,
  note,
  typing = false,
  typingLabel = "Assistant is typing",
}: AssistantConversationProps) {
  return (
    <section
      aria-label={label}
      className="mx-auto grid w-full max-w-3xl min-w-0 justify-items-center gap-sm bg-background py-lg text-foreground"
    >
      <Badge className="max-w-full whitespace-normal wrap-anywhere" variant="outline">
        {contextLabel}
      </Badge>
      {welcome && messages.length === 0 ? (
        <ChatWelcome {...welcome} composer={composer} context="visitor" />
      ) : (
        <ChatWindow
          className="w-full min-w-0 rounded-2xl border border-border px-md py-lg @max-[600px]:px-md [&_[data-chat-backdrop]]:hidden"
          composer={{ hint: false, ...composer }}
          note={note}
          started
          title={label}
        >
          <div aria-label={label} className="grid min-w-0 gap-sm" role="log">
            {messages.map(({ id, role, text }) => (
              <ChatBubble
                className={cn(
                  "whitespace-pre-wrap break-words shadow-none",
                  role === "user"
                    ? "justify-self-end bg-primary from-primary to-primary"
                    : "justify-self-start border!",
                )}
                enableHover={false}
                key={id}
                maxWidth="90%"
                variant={role === "user" ? "sent" : "received"}
              >
                <span className="sr-only">{role === "user" ? "You: " : "Assistant: "}</span>
                {text}
              </ChatBubble>
            ))}
          </div>
          {typing && (
            <div className="mt-sm w-fit" role="status">
              <span className="sr-only">{typingLabel}</span>
              <div aria-hidden="true">
                <ChatTyping className="[&_span]:motion-reduce:animate-none" showBubble />
              </div>
            </div>
          )}
        </ChatWindow>
      )}
    </section>
  );
}
