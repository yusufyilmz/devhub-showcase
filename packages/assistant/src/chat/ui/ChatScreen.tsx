"use client";

import { type ReactNode, useEffect, useRef } from "react";

import { ArrowLeft, Plus, SquarePen } from "lucide-react";

import { format, getMessages, type Locale } from "@internal/config/i18n";
import { Brand } from "@mydevstudio/ui/brand";
import { Button } from "@mydevstudio/ui/button";
import { ChatContextBadge } from "@mydevstudio/ui/chat-context-badge";
import { ChatWindow } from "@mydevstudio/ui/chat-window";
import { Header } from "@mydevstudio/ui/header";
import { ThemeToggle } from "@mydevstudio/ui/theme-toggle";

import { Conversation, ConversationError } from "./Conversation";
import { chatWindowCopy } from "./copy";

export type ChatScreenProps = {
  accountMenu?: ReactNode;
  /** Language of the window copy and starters. Defaults to English. */
  locale?: Locale;
  message: string;
  onMessageChange: (message: string) => void;
  onSubmit: () => void;
  onReset: () => void;
  onStop: () => void;
  busy: boolean;
  disabled: boolean;
  messages: { id: number | string; role: "user" | "assistant"; text: string }[];
  review?: ReactNode;
  notice?: ReactNode;
  publicGuide?: "member" | "guest";
  guidance?: ReactNode;
  onRetry?: () => void;
  error?: string;
  status?: string;
  actions?: ReactNode;
  editorHref?: string;
  visitor?: { href: string; name: string };
};
function chatActivity({
  busy,
  error,
  message,
  messages,
}: Pick<ChatScreenProps, "busy" | "error" | "message" | "messages">) {
  const assistantReply = messages.at(-1)?.role === "assistant";
  if (busy) return assistantReply ? "writing" : "thinking";
  if (error) return "error";
  if (message.trim()) return "listening";
  return assistantReply ? "happy" : "idle";
}

export function ChatScreen({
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
  publicGuide,
  guidance,
  onRetry,
  error,
  status,
  actions,
  editorHref,
  visitor,
}: ChatScreenProps) {
  const started = messages.length > 0;
  const workspaceHref = visitor?.href ?? editorHref ?? "/";
  const copy = chatWindowCopy(locale, Boolean(visitor));
  const { chatWindow, chatSectionInput, companion: help } = getMessages(locale).chat;
  const badge = visitor || publicGuide === "guest" ? copy.badge : chatWindow.privateBadge;
  const starters = publicGuide
    ? [
        {
          detail: help.workspaceQuestion,
          icon: "layout" as const,
          prompt: help.workspaceQuestion,
          title: help.workspace,
        },
        {
          detail: help.themeQuestion,
          icon: "pen" as const,
          prompt: help.themeQuestion,
          title: help.settings,
        },
        {
          detail: help.exampleQuestion,
          icon: "lines" as const,
          prompt: help.exampleQuestion,
          title: help.examples,
        },
      ]
    : copy.starters;
  const thread = useRef<HTMLElement>(null);
  useEffect(() => {
    if (messages.length === 0) return;
    const node = thread.current;
    if (node) node.scrollTo?.({ behavior: "instant", top: node.scrollHeight });
  }, [messages]);
  return (
    <main className="h-dvh p-2 text-foreground sm:p-4" id="admin-content">
      <section
        aria-label={visitor ? "Portfolio assistant conversation" : "Studio assistant conversation"}
        className="mx-auto flex h-full max-w-6xl flex-col gap-3 sm:gap-6"
      >
        <Header
          actions={
            <>
              <Button href={workspaceHref} size="sm" variant="ghost">
                {visitor ? <ArrowLeft aria-hidden="true" /> : <SquarePen aria-hidden="true" />}
                <span className="max-sm:sr-only">
                  {publicGuide === "guest" ? help.back : copy.workspaceLink}
                </span>
              </Button>
              {actions}
              <Button disabled={busy} onClick={onReset} size="sm" type="button" variant="ghost">
                <Plus aria-hidden="true" />
                <span className="max-sm:sr-only">{copy.newChat}</span>
              </Button>
            </>
          }
          leading={
            <>
              <Brand href="/" kind="mark" />
              <span className="hidden text-sm font-semibold md:inline">{copy.label}</span>
            </>
          }
          settings={
            <>
              <ThemeToggle companionLabels={help} />
              {accountMenu}
            </>
          }
        />
        <div className="flex min-h-0 flex-1 items-center justify-center">
          <ChatWindow
            className={started ? undefined : "max-h-full overflow-y-auto"}
            composer={{
              badge: <ChatContextBadge label={badge} />,
              busy,
              companion: {
                activity: chatActivity({ busy, error, message, messages }),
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
              sendLabel: chatSectionInput.sendMessage,
              stopLabel: chatWindow.stop,
              value: message,
            }}
            context={visitor ? "portfolio" : "studio"}
            description={publicGuide ? help.explore : copy.description}
            eyebrow={copy.eyebrow}
            fit={started}
            footer={guidance ?? notice}
            note={guidance ? undefined : copy.note}
            started={started}
            starters={starters}
            startersLabel={copy.startersLabel}
            status={
              (error || status) && (
                <>
                  {error && <ConversationError error={error} locale={locale} onRetry={onRetry} />}
                  {status && <p role="status">{status}</p>}
                </>
              )
            }
            threadLabel={chatWindow.conversation}
            threadRef={thread}
            title={copy.title}
            titleAccent={format(copy.titleAccent, { name: visitor?.name ?? "" })}
          >
            <h1 className="sr-only">{copy.label}</h1>
            <Conversation
              busy={busy}
              label={copy.label}
              locale={locale}
              messages={messages}
              review={review}
            />
          </ChatWindow>
        </div>
      </section>
    </main>
  );
}
