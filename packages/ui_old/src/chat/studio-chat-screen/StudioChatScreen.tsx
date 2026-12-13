"use client";

import "../studio-chat.css";

import { useEffect, useRef } from "react";

import { ArrowLeft, Plus, Sparkles, SquarePen } from "lucide-react";

import { format } from "@shared/i18n";

import { Button } from "../../actions/button";
import { Brand } from "../../navigation/brand";
import { Header } from "../../navigation/header";
import { ThemeToggle } from "../../theme";
import { ChatWindow } from "../chat-window";
import { chatWindowStyles } from "../chat-window/styles";
import { studioChatScreenStyles } from "../styles";
import type { StudioChatScreenOptions } from "../types";
import { chatWindowCopy } from "./copy";

function chatActivity({
  busy,
  error,
  messages,
}: Pick<StudioChatScreenOptions, "busy" | "error" | "messages">) {
  const assistantReply = messages.at(-1)?.role === "assistant";
  if (busy) return assistantReply ? "writing" : "thinking";
  if (error) return "error";
  return assistantReply ? "happy" : "idle";
}

function Conversation({
  busy,
  label,
  messages,
  review,
  working,
}: Pick<StudioChatScreenOptions, "busy" | "messages" | "review"> & {
  label: string;
  working: string;
}) {
  return (
    <>
      <h1 className={chatWindowStyles.conversationHeading}>{label}</h1>
      <div
        aria-busy={busy}
        aria-label="Conversation"
        aria-live="polite"
        className={chatWindowStyles.thread}
        role="log"
      >
        {messages.map((item) =>
          item.role === "user" ? (
            <p className={chatWindowStyles.userMessage} data-role="user" key={item.id}>
              <span className="sr-only">You: </span>
              {item.text}
            </p>
          ) : (
            <article className={chatWindowStyles.message} data-role="assistant" key={item.id}>
              <span aria-hidden="true" className={chatWindowStyles.assistantMark}>
                <Sparkles size={17} strokeWidth={1.65} />
              </span>
              <div className="min-w-0">
                <p className={chatWindowStyles.assistantLabel}>{label}</p>
                <p className={chatWindowStyles.messageText}>{item.text}</p>
              </div>
            </article>
          ),
        )}
        {busy && (
          <p className={studioChatScreenStyles.element15} role="status">
            {working}
          </p>
        )}
        {review}
      </div>
    </>
  );
}

/** Full-page assistant: the shared header over the shared chat window. */
export function StudioChatScreen({
  accountMenu,
  locale = "en",
  message,
  onMessageChange,
  onSubmit,
  onReset,
  onStop,
  busy,
  disabled,
  messages,
  review,
  notice,
  error,
  status,
  actions,
  editorHref,
  visitor,
}: StudioChatScreenOptions) {
  const started = messages.length > 0;
  const workspaceHref = visitor?.href ?? editorHref ?? "/";
  const copy = chatWindowCopy(locale, Boolean(visitor));
  const thread = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (messages.length === 0) return;
    const node = thread.current;
    if (node) node.scrollTo({ behavior: "instant", top: node.scrollHeight });
  }, [messages]);
  return (
    <main className={studioChatScreenStyles.element1} id="admin-content">
      <section
        aria-label={visitor ? "Portfolio assistant conversation" : "Studio assistant conversation"}
        className={studioChatScreenStyles.element7}
      >
        <Header
          actions={
            <>
              <div className={studioChatScreenStyles.headerActions}>
                <a className={studioChatScreenStyles.headerAction} href={workspaceHref}>
                  {visitor ? <ArrowLeft aria-hidden="true" /> : <SquarePen aria-hidden="true" />}
                  <span className={studioChatScreenStyles.headerActionLabel}>
                    {copy.workspaceLink}
                  </span>
                </a>
                {actions}
                <Button
                  className={studioChatScreenStyles.headerAction}
                  disabled={busy}
                  onClick={onReset}
                  type="button"
                  variant="ghost"
                >
                  <Plus aria-hidden="true" />
                  <span className={studioChatScreenStyles.headerActionLabel}>{copy.newChat}</span>
                </Button>
              </div>
              <span aria-hidden="true" className={studioChatScreenStyles.headerDivider} />
              <ThemeToggle />
              {accountMenu}
            </>
          }
          brand={
            <>
              <Brand />
              <span aria-hidden="true" className={studioChatScreenStyles.brandDivider} />
              <span className={studioChatScreenStyles.element9}>{copy.label}</span>
            </>
          }
          variant="platform"
        />
        <div className={studioChatScreenStyles.element11}>
          <ChatWindow
            composer={{
              badge: (
                <>
                  <Sparkles aria-hidden="true" /> {copy.badge}
                </>
              ),
              busy,
              companion: {
                activity: chatActivity({ busy, error, messages }),
                agent: visitor ? "portfolio" : "studio",
              },
              disabled,
              hint: (
                <>
                  <kbd>Enter</kbd> {copy.enterToSend}
                </>
              ),
              maxLength: visitor ? 2000 : undefined,
              onChange: onMessageChange,
              onStop,
              onSubmit,
              placeholder: started ? copy.placeholderStarted : copy.placeholder,
              value: message,
            }}
            description={copy.description}
            eyebrow={copy.eyebrow}
            fit
            footer={notice}
            note={copy.note}
            started={started}
            starters={copy.starters}
            startersLabel={copy.startersLabel}
            status={
              (error || status) && (
                <>
                  {error && (
                    <p className={studioChatScreenStyles.element19} role="alert">
                      {error}
                    </p>
                  )}
                  {status && <p role="status">{status}</p>}
                </>
              )
            }
            threadRef={thread}
            title={copy.title}
            titleAccent={format(copy.titleAccent, { name: visitor?.name ?? "" })}
          >
            <Conversation
              busy={busy}
              label={copy.label}
              messages={messages}
              review={review}
              working={copy.working}
            />
          </ChatWindow>
        </div>
      </section>
    </main>
  );
}
