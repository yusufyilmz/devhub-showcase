"use client";

import { useState } from "react";

import { Sparkles } from "lucide-react";

import type { Locale } from "@internal/config/i18n";
import { chatStorage } from "@internal/runtime/storage";
import { ChatWindow } from "@mydevstudio/ui/chat-window";
import { Section } from "@mydevstudio/ui/section";

import { chatWindowCopy } from "./copy";

/**
 * Homepage entry to the Studio assistant: the same chat window as `/studio/chat`. Sending (or
 * pressing Enter) carries the message over to the chat page.
 */
export function HomeChatLauncher({
  locale = "en",
  signedIn = true,
}: {
  locale?: Locale;
  signedIn?: boolean;
}) {
  const [message, setMessage] = useState("");
  const copy = chatWindowCopy(locale);
  function open() {
    if (message.trim()) chatStorage.setPending(message.trim());
    window.location.assign(
      signedIn ? "/studio/chat" : locale === "tr" ? "/tr?chat=preview" : "/?chat=preview",
    );
  }
  return (
    <Section
      aria-labelledby="home-chat-title"
      className="home-container home-chat-launcher px-4 py-16"
      id="start"
    >
      <ChatWindow
        className="rounded-3xl"
        composer={{
          badge: (
            <>
              <Sparkles aria-hidden="true" /> {copy.badge}
            </>
          ),
          hint: (
            <>
              <kbd>Enter</kbd> {copy.enterToSend}
            </>
          ),
          onChange: setMessage,
          onSubmit: open,
          placeholder: copy.placeholder,
          value: message,
        }}
        description={copy.description}
        eyebrow={copy.eyebrow}
        headingId="home-chat-title"
        headingLevel={2}
        note={copy.note}
        starters={copy.starters}
        startersLabel={copy.startersLabel}
        title={copy.title}
        titleAccent={copy.titleAccent}
      />
    </Section>
  );
}
