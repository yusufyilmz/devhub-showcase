"use client";

import { useState } from "react";

import { Sparkles } from "lucide-react";

import { chatStorage } from "@shared/runtime/storage";
import { Section } from "@shared/ui/layout";
import { StudioButton } from "@shared/ui/studio-button";

import { ChatComposer } from "../chat-composer/ChatComposer";
import { studioChatSuggestions } from "../studio-chat-screen/copy";
import { chatLauncherStyles } from "./styles";

export type HomeChatLauncherCopy = {
  eyebrow: string;
  note: string;
  placeholder: string;
  title: string;
};

const defaultCopy: HomeChatLauncherCopy = {
  eyebrow: "A little help, a lot of possibility",
  note: "Shape your portfolio and CV with Studio. You review every change.",
  placeholder: "What would you like to create?",
  title: "Where would you like to start?",
};

export function HomeChatLauncher({ copy = defaultCopy }: { copy?: HomeChatLauncherCopy }) {
  const [message, setMessage] = useState("");
  function open() {
    if (message.trim()) chatStorage.setPending(message.trim());
    window.location.assign("/studio/chat");
  }
  return (
    <Section asChild>
      <section aria-labelledby="home-chat-title" className={chatLauncherStyles.section} id="start">
        <div className={chatLauncherStyles.panel}>
          <span aria-hidden="true" className={chatLauncherStyles.mark}>
            <Sparkles />
          </span>
          <div className={chatLauncherStyles.identity}>
            <p className={chatLauncherStyles.eyebrow}>{copy.eyebrow}</p>
            <h2 className={chatLauncherStyles.title} id="home-chat-title">
              {copy.title}
            </h2>
          </div>
          <div className={chatLauncherStyles.composer}>
            <ChatComposer
              onChange={setMessage}
              onSubmit={open}
              placeholder={copy.placeholder}
              value={message}
            />
          </div>
          <fieldset className={chatLauncherStyles.suggestions}>
            <legend className="sr-only">Starter prompts</legend>
            {studioChatSuggestions.map((suggestion) => (
              <StudioButton
                aria-pressed={message === suggestion}
                className={chatLauncherStyles.suggestion}
                key={suggestion}
                onClick={() => setMessage(suggestion)}
                type="button"
                variant="unstyled"
              >
                {suggestion}
              </StudioButton>
            ))}
          </fieldset>
          <p className={chatLauncherStyles.note}>{copy.note}</p>
        </div>
      </section>
    </Section>
  );
}
