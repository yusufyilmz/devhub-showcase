"use client";

import "./chat-welcome.css";

import { useId } from "react";

import { Sparkles } from "lucide-react";

import { format, type Locale } from "@shared/i18n";

import { ChatWindow, type ChatWindowProps } from "../../../chat/chat-window";
import { chatWindowCopy } from "../../../chat/studio-chat-screen/copy";

type ChatWelcomeContent = Partial<
  Pick<
    ReturnType<typeof chatWindowCopy>,
    | "badge"
    | "description"
    | "eyebrow"
    | "note"
    | "placeholder"
    | "starters"
    | "startersLabel"
    | "title"
    | "titleAccent"
  >
>;

export type ChatWelcomeProps = {
  composer: ChatWindowProps["composer"];
  content?: ChatWelcomeContent;
  context?: "studio" | "visitor";
  locale?: Locale;
  visitorName?: string;
};

export function ChatWelcome({
  composer,
  content,
  context = "studio",
  locale = "en",
  visitorName,
}: ChatWelcomeProps) {
  const titleId = `chat-welcome-title-${useId()}`;
  const visitor = context === "visitor";
  const copy = chatWindowCopy(locale, visitor);
  const display = { ...copy, ...content };
  const showAccent = !visitor || Boolean(visitorName || content?.titleAccent);
  return (
    <section
      aria-label={display.eyebrow}
      className="min-w-0 bg-background"
      data-chat-welcome={context}
    >
      <ChatWindow
        className={visitor ? "chat-welcome-visitor" : undefined}
        composer={{
          badge: (
            <>
              <Sparkles aria-hidden="true" /> {display.badge}
            </>
          ),
          hint: (
            <>
              <kbd>Enter</kbd> {copy.enterToSend}
            </>
          ),
          maxLength: visitor ? 2000 : undefined,
          placeholder: display.placeholder,
          ...composer,
        }}
        description={display.description}
        eyebrow={display.eyebrow}
        headingId={titleId}
        headingLevel={2}
        note={display.note}
        starters={display.starters}
        startersLabel={display.startersLabel}
        title={
          showAccent || content?.title ? display.title : `${display.title.replace(/[,?.]+$/, "")}?`
        }
        titleAccent={
          showAccent
            ? (content?.titleAccent ?? format(copy.titleAccent, { name: visitorName ?? "" }))
            : undefined
        }
      />
    </section>
  );
}
