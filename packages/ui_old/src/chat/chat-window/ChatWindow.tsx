"use client";

import { useId } from "react";

import { cn } from "cn";
import { ArrowUpRight, PanelsTopLeft, PenLine, Sparkles, TextAlignStart } from "lucide-react";

import { Button } from "../../actions/button";
import { ChatComposer } from "../chat-composer/ChatComposer";
import { ChatNote } from "./ChatNote";
import { OrbitBackdrop } from "./OrbitBackdrop";
import { chatWindowStyles } from "./styles";
import type { ChatStarter, ChatStarterIcon, ChatWindowProps } from "./types";

const starterIcons = {
  layout: PanelsTopLeft,
  lines: TextAlignStart,
  pen: PenLine,
} satisfies Record<ChatStarterIcon, unknown>;

function ChatStarters({
  label,
  onPick,
  starters,
  value,
}: {
  label: string;
  onPick: (prompt: string) => void;
  starters: readonly ChatStarter[];
  value: string;
}) {
  const headingId = useId();
  return (
    <section aria-labelledby={headingId} className={chatWindowStyles.starters}>
      <h2 className={chatWindowStyles.starterHeading} id={headingId}>
        {label}
      </h2>
      <div className={chatWindowStyles.starterGrid}>
        {starters.map(({ detail, icon, prompt, title }) => {
          const Icon = starterIcons[icon];
          return (
            <Button
              aria-pressed={value === prompt}
              className={chatWindowStyles.starter}
              key={title}
              onClick={() => onPick(prompt)}
              type="button"
              variant="ghost"
            >
              <span aria-hidden="true" className={chatWindowStyles.starterIcon}>
                <Icon size={16} strokeWidth={1.65} />
              </span>
              <span aria-hidden="true" className={chatWindowStyles.starterArrow}>
                <ArrowUpRight size={15} strokeWidth={1.65} />
              </span>
              <span className={chatWindowStyles.starterTitle}>{title}</span>
              <span className={chatWindowStyles.starterDetail}>{detail}</span>
            </Button>
          );
        })}
      </div>
    </section>
  );
}

const defaultBadge = (
  <>
    <Sparkles aria-hidden="true" /> Studio
  </>
);

const defaultHint = (
  <>
    <kbd>Enter</kbd> to send
  </>
);

function ChatIntro({
  description,
  eyebrow,
  headingId,
  headingLevel,
  title,
  titleAccent,
}: Pick<
  ChatWindowProps,
  "description" | "eyebrow" | "headingId" | "headingLevel" | "title" | "titleAccent"
>) {
  const Heading = headingLevel === 1 ? "h1" : "h2";
  return (
    <div className={chatWindowStyles.intro}>
      <div aria-hidden="true" className={chatWindowStyles.emblem} data-slot="chat-window-emblem">
        <Sparkles strokeWidth={1.65} />
      </div>
      {eyebrow && (
        <p className={chatWindowStyles.eyebrow} data-slot="chat-window-eyebrow">
          <span
            aria-hidden="true"
            className={chatWindowStyles.eyebrowDot}
            data-slot="chat-window-eyebrow-dot"
          />
          {eyebrow}
        </p>
      )}
      <Heading className={chatWindowStyles.title} data-slot="chat-window-title" id={headingId}>
        {title}
        {titleAccent && (
          <>
            {" "}
            <span className={chatWindowStyles.titleAccent} data-slot="chat-window-title-accent">
              {titleAccent}
            </span>
          </>
        )}
      </Heading>
      {description && (
        <p className={chatWindowStyles.description} data-slot="chat-window-description">
          {description}
        </p>
      )}
    </div>
  );
}

/**
 * Reusable assistant window: emblem, eyebrow, two-line title, composer, starter cards and a
 * note. The Studio chat page passes the conversation as `children` once it has started; the
 * homepage shows only the intro and sends the first message on to the chat page. With `fit`
 * the window fills its parent's height without scrolling: the intro shrinks to short screens
 * and, once started, only the conversation (`threadRef`) scrolls.
 */
export function ChatWindow({
  composer,
  starters = [],
  startersLabel = "Or try a starter",
  note,
  footer,
  detailsLabel = "More about this assistant",
  fit = false,
  threadRef,
  started = false,
  children,
  status,
  className,
  headingLevel = 1,
  ...intro
}: ChatWindowProps) {
  return (
    <div
      className={cn(chatWindowStyles.root, fit && chatWindowStyles.rootFit, className)}
      data-fit={fit || undefined}
      data-started={started}
    >
      <OrbitBackdrop />
      <div className={cn(chatWindowStyles.content, fit && chatWindowStyles.contentFit)}>
        {started ? (
          <div
            className={cn(chatWindowStyles.conversation, fit && chatWindowStyles.conversationFit)}
            ref={threadRef}
          >
            {children}
          </div>
        ) : (
          <ChatIntro headingLevel={headingLevel} {...intro} />
        )}
        <div className={chatWindowStyles.composer} data-slot="chat-window-composer">
          <ChatComposer
            {...composer}
            badge={composer.badge ?? defaultBadge}
            hint={composer.hint ?? defaultHint}
            layout="stacked"
          />
        </div>
        {status && <div className={chatWindowStyles.status}>{status}</div>}
        {!started && starters.length > 0 && (
          <ChatStarters
            label={startersLabel}
            onPick={composer.onChange}
            starters={starters}
            value={composer.value}
          />
        )}
        {note ? (
          <ChatNote details={footer} detailsLabel={detailsLabel} note={note} />
        ) : (
          footer && <div className={chatWindowStyles.footer}>{footer}</div>
        )}
      </div>
    </div>
  );
}
