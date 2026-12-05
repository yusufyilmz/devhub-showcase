"use client";

import { useState } from "react";

import { Sparkles } from "lucide-react";

import type { Locale } from "@shared/i18n";
import { chatStorage } from "@shared/runtime/storage";
import { Section } from "@shared/ui/layout";

import { ChatWindow } from "../chat-window";
import { chatWindowCopy } from "../studio-chat-screen/copy";
import { chatLauncherStyles } from "./styles";

/**
 * Homepage entry to the Studio assistant: the same chat window as `/studio/chat`. Sending (or
 * pressing Enter) carries the message over to the chat page.
 */
export function HomeChatLauncher({ locale = "en" }: { locale?: Locale }) {
  const [message, setMessage] = useState("");
  const copy = chatWindowCopy(locale);
  function open() {
    if (message.trim()) chatStorage.setPending(message.trim());
    window.location.assign("/studio/chat");
  }
  return (
    <Section asChild>
      <section aria-labelledby="home-chat-title" className={chatLauncherStyles.section} id="start">
        <ChatWindow
          className={chatLauncherStyles.window}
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
      </section>
    </Section>
  );
}
