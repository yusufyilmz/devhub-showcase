import { useEffect, useRef } from "react";

import { X } from "lucide-react";

import { getMessages } from "@internal/config/i18n";
import { useLocale } from "@internal/config/i18n/react";
import { Button } from "@mydevstudio/ui/button";
import { ChatInput } from "@mydevstudio/ui/chat-input";

import { Conversation, ConversationError, type ConversationMessage } from "./Conversation";

export function ChatPanel({
  title,
  titleId,
  notice,
  messages,
  emptyDescription,
  value,
  onValueChange,
  onRetry,
  onStop,
  onSubmit,
  busy,
  error,
  inputLabel,
  sendLabel,
  onClose,
  closeLabel,
  onClear,
  disabled,
}: {
  title: string;
  titleId: string;
  notice?: string;
  messages: ConversationMessage[];
  emptyDescription: string;
  value: string;
  onValueChange: (value: string) => void;
  onRetry?: () => void;
  onStop?: () => void;
  onSubmit: (value: string) => void;
  busy: boolean;
  error?: string;
  inputLabel: string;
  sendLabel: string;
  onClose: () => void;
  closeLabel: string;
  onClear?: () => void;
  disabled?: boolean;
}) {
  const locale = useLocale();
  const { chatWindow } = getMessages(locale).chat;
  const thread = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (messages.length && thread.current) thread.current.scrollTop = thread.current.scrollHeight;
  }, [messages]);
  return (
    <div className="flex min-h-0 flex-1 flex-col gap-3">
      <header className="flex items-center justify-between gap-2">
        <h2 className="text-lg font-semibold" id={titleId}>
          {title}
        </h2>
        <Button aria-label={closeLabel} onClick={onClose} presentation="icon" variant="ghost">
          <X aria-hidden="true" />
        </Button>
      </header>
      {notice && <p className="text-sm text-muted-foreground">{notice}</p>}
      <div className="min-h-16 flex-1 overflow-y-auto" ref={thread}>
        {!messages.length && <p className="text-sm text-muted-foreground">{emptyDescription}</p>}
        <Conversation busy={busy} label={title} locale={locale} messages={messages} />
      </div>
      {error && <ConversationError error={error} locale={locale} onRetry={onRetry} />}
      <ChatInput
        busy={busy}
        disabled={disabled}
        label={inputLabel}
        maxLength={2000}
        onChange={onValueChange}
        onStop={onStop}
        onSubmit={() => onSubmit(value.trim())}
        placeholder={inputLabel}
        sendLabel={sendLabel}
        stopLabel={chatWindow.stop}
        value={value}
      />
      {onClear && (
        <Button disabled={busy} onClick={onClear} variant="ghost">
          Clear conversation
        </Button>
      )}
    </div>
  );
}
