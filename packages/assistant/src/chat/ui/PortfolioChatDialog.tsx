"use client";

import { type ReactNode, useEffect, useId, useRef, useState } from "react";

import { chatStorage } from "@internal/runtime/storage";
import { Button } from "@mydevstudio/ui/button";

import { ChatPanel } from "./ChatPanel";
import { useVisitorChat } from "./use-visitor-chat";

export type PortfolioChatProps = {
  sources?: ReactNode;
  identity: string;
  revision: number;
  name: string;
  send: (message: string, sessionId: string, signal: AbortSignal) => Promise<string>;
};
export function PortfolioChat(props: PortfolioChatProps) {
  const [open, setOpen] = useState(false);
  return (
    <div className="fixed right-4 bottom-4 z-[100]">
      <Button
        className="max-w-[calc(100vw-2rem)] rounded-full"
        onClick={() => setOpen(true)}
        type="button"
        variant="primary"
      >
        Ask about {props.name}
      </Button>
      {open && (
        <ChatDialog
          key={`${props.identity}:${props.revision}`}
          {...props}
          close={() => setOpen(false)}
        />
      )}
    </div>
  );
}
function ChatDialog({
  sources,
  identity,
  revision,
  name,
  send,
  close,
}: PortfolioChatProps & { close: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const label = useId();
  const chat = useVisitorChat(
    chatStorage.visitorKey({ id: identity, revision }),
    send,
    "The assistant is unavailable, the published portfolio changed, or its allowance was reached. Reload this page to refresh published information, or try later.",
  );
  useEffect(() => {
    dialog.current?.showModal();
  }, []);
  return (
    <dialog
      aria-labelledby={label}
      className="fixed inset-auto right-4 bottom-4 m-0 h-[min(36rem,calc(100dvh-2rem))] w-[min(28rem,calc(100vw-2rem))] overflow-auto rounded-2xl border border-border bg-card p-5 text-foreground shadow-lg backdrop:bg-background/70 open:flex open:flex-col"
      onCancel={close}
      ref={dialog}
    >
      {sources}
      <ChatPanel
        busy={chat.pending}
        closeLabel="Close portfolio assistant"
        disabled={!chat.ready}
        emptyDescription={`Ask about ${name}’s experience, skills or projects.`}
        error={chat.error}
        inputLabel="Your question"
        messages={chat.messages}
        notice="Answers use published portfolio information. AI can make mistakes. Questions are sent to OpenAI. Avoid sharing sensitive information."
        onClear={chat.reset}
        onClose={close}
        onRetry={chat.retry}
        onStop={chat.stop}
        onSubmit={chat.submit}
        onValueChange={chat.setQuestion}
        sendLabel="Send question"
        title={`${name}’s portfolio assistant`}
        titleId={label}
        value={chat.question}
      />
    </dialog>
  );
}
