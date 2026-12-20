"use client";

import { useEffect, useState } from "react";

import { getMessages, type Locale } from "@internal/config/i18n";
import { chatStorage } from "@internal/runtime/storage";
import { Button } from "@mydevstudio/ui/button";

import { ChatScreen, type ChatScreenProps } from "./ChatScreen";

/** Public product guidance never reads a workspace or calls a provider. */
export function PublicChat({ locale }: { locale: Locale }) {
  const copy = getMessages(locale).chat.companion;
  const [ready, setReady] = useState(false);
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState<ChatScreenProps["messages"]>([]);
  useEffect(() => {
    setReady(true);
    const pending = chatStorage.takePending();
    if (pending) setMessage(pending.slice(0, 4000));
  }, []);
  function submit() {
    if (!message.trim()) return;
    const text = /theme|appearance|color|companion|tema|renk|asistan/i.test(message)
      ? copy.themeTip
      : /example|template|örnek|şablon/i.test(message)
        ? copy.exampleTip
        : copy.workspaceTip;
    setMessages((previous) => [
      ...previous,
      { id: previous.length, role: "user", text: message },
      { id: previous.length + 1, role: "assistant", text },
    ]);
    setMessage("");
  }
  return (
    <ChatScreen
      busy={false}
      disabled={!ready}
      editorHref={locale === "tr" ? "/tr" : "/"}
      guidance={
        <>
          {copy.preview}{" "}
          <Button href="/login" variant="link">
            {copy.signIn}
          </Button>
        </>
      }
      locale={locale}
      message={message}
      messages={messages}
      onMessageChange={setMessage}
      onReset={() => {
        setMessages([]);
        setMessage("");
      }}
      onStop={() => {}}
      onSubmit={submit}
      publicGuide="guest"
    />
  );
}
