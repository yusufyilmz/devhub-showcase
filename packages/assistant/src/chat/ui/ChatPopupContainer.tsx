"use client";

import { type ReactNode, useEffect, useId, useState } from "react";

import { useChatMessages, useChatState } from "@internal/runtime/chat";
import { type ChatMessage, ChatRole, type ChatType } from "@internal/types";

import { ChatPanel } from "./ChatPanel";
import type { ConversationMessage } from "./Conversation";

interface ChatPopupProps {
  closeChat: (chatFinished: boolean) => void;
  handleSendMessage: (
    input: ChatMessage,
    sessionId: string,
    onDelta?: (text: string) => void,
  ) => Promise<ChatMessage>;
  sources?: ReactNode;
  type: ChatType;
}

export const ChatPopupContainer = ({
  handleSendMessage,
  type,
  closeChat,
  sources,
}: ChatPopupProps) => {
  const sessionId = useChatState((state) => state.sessionId);
  const addMessage = useChatState((state) => state.addMessage);
  const messages = useChatMessages(type);
  const [draft, setDraft] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [partial, setPartial] = useState("");
  const [isChatFinished, setIsChatFinished] = useState(false);
  const titleId = useId();

  const handleSendMessageAction = async (input: string): Promise<void> => {
    if (!input || isTyping || isChatFinished) return;

    setIsTyping(true);
    setPartial("");
    setDraft("");

    const lastMessage = messages.filter((message) => message.type === type).pop();
    const newMessage = {
      category: lastMessage?.category,
      content: input,
      role: ChatRole.User,
      timestamp: Date.now(),
      type,
    } as ChatMessage;

    addMessage(newMessage);

    try {
      const response = await handleSendMessage(newMessage, sessionId, (text) =>
        setPartial((value) => value + text),
      );
      addMessage(response);
    } catch (e) {
      const error = e as Error;
      addMessage({
        category: "error",
        content: error.message || "The assistant is unavailable. Please try later.",
        role: ChatRole.System,
        timestamp: Date.now(),
        type,
      } as ChatMessage);
    } finally {
      setPartial("");
      setIsTyping(false);
    }
  };

  useEffect(() => {
    if (messages.length > 1 && messages[messages.length - 1]?.category === "end") {
      setIsChatFinished(true);
    }
  }, [messages]);

  return (
    <div className="fixed bottom-0 right-0 z-[250] md:right-4">
      <div
        aria-labelledby={titleId}
        className="chat-panel relative flex h-[min(32rem,90dvh)] w-[min(24rem,100vw)] flex-col overflow-auto rounded-2xl border border-border bg-card p-4 text-foreground shadow-lg"
        role="dialog"
      >
        {type === "cv" && sources}
        <ChatPanel
          busy={isTyping}
          closeLabel="Close chat"
          disabled={isChatFinished}
          emptyDescription="Start the conversation."
          inputLabel={isChatFinished ? "Conversation ended" : "Your message"}
          messages={[
            ...messages.map<ConversationMessage>((message) => ({
              id: `${message.timestamp ?? ""}:${message.role}:${message.content}`,
              role:
                message.role === ChatRole.User
                  ? "user"
                  : message.role === ChatRole.System
                    ? "system"
                    : "assistant",
              text: message.title ? `${message.title}\n${message.content}` : message.content,
            })),
            ...(partial ? [{ id: "streaming", role: "assistant" as const, text: partial }] : []),
          ]}
          onClose={() => closeChat(isChatFinished)}
          onSubmit={handleSendMessageAction}
          onValueChange={setDraft}
          sendLabel="Send"
          title={type === "cv" ? "Portfolio assistant" : "Referral assistant"}
          titleId={titleId}
          value={draft}
        />
      </div>
    </div>
  );
};
