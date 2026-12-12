"use client";

import { type ReactNode, type Ref, useId, useRef } from "react";

import { cn } from "cn";

import { Typography } from "../../typography/typography";
import { AssistantGlyph } from "../chat-assistant-glyph";
import { ChatComposer, type ChatComposerProps } from "../chat-composer";
import { ChatContextBadge } from "../chat-context-badge";
import { ChatNote } from "../chat-note";
import { type ChatStarterOption, ChatStarters } from "../chat-starters";

export type ChatWindowProps = {
  title: ReactNode;
  titleAccent?: ReactNode;
  eyebrow?: ReactNode;
  description?: ReactNode;
  headingLevel?: 1 | 2;
  headingId?: string;
  context?: "studio" | "portfolio";
  composer: Omit<ChatComposerProps, "layout">;
  starters?: readonly ChatStarterOption[];
  startersLabel?: string;
  note?: ReactNode;
  footer?: ReactNode;
  detailsLabel?: string;
  started?: boolean;
  children?: ReactNode;
  /** Host-provided status or error content, such as a retry action. */
  status?: ReactNode;
  /** Fit the conversation to the parent's height and scroll the thread independently. */
  fit?: boolean;
  threadRef?: Ref<HTMLElement>;
  threadLabel?: string;
  className?: string;
};

const defaultHint = (
  <>
    <kbd>Enter</kbd> to send
  </>
);

function ChatWindowIntro({
  title,
  titleAccent,
  eyebrow,
  description,
  headingLevel,
  titleId,
  context,
}: Pick<
  ChatWindowProps,
  "title" | "titleAccent" | "eyebrow" | "description" | "headingLevel" | "context"
> & {
  titleId: string;
}) {
  const Heading = headingLevel === 1 ? "h1" : "h2";
  return (
    <header className="flex flex-col items-center gap-4 text-center">
      <div className="grid size-16.5 place-items-center rounded-2xl border border-border bg-card shadow-sm">
        <AssistantGlyph size={32} />
      </div>
      {eyebrow && (
        <Typography
          as="p"
          className="font-mono text-xs font-medium tracking-wider text-muted-foreground uppercase"
          variant="inherit"
        >
          {eyebrow}
        </Typography>
      )}
      <Heading
        className={cn(
          "text-4xl leading-tight font-bold tracking-tight text-balance wrap-anywhere",
          context === "studio" ? "@min-[600px]:text-[4rem]" : "@min-[600px]:text-5xl",
        )}
        id={titleId}
      >
        {title}
        {titleAccent && (
          <>
            {" "}
            <span className="block text-primary">{titleAccent}</span>
          </>
        )}
      </Heading>
      {description && (
        <Typography as="p" className="text-sm text-muted-foreground" variant="inherit">
          {description}
        </Typography>
      )}
    </header>
  );
}

/** Composes a welcome or a conversation around the same controlled composer. */
export function ChatWindow({
  title,
  titleAccent,
  eyebrow,
  description,
  headingLevel = 1,
  headingId,
  context = "studio",
  composer,
  starters = [],
  startersLabel,
  note,
  footer,
  detailsLabel,
  started = false,
  children,
  status,
  fit = false,
  threadRef,
  threadLabel = "Conversation",
  className,
}: ChatWindowProps) {
  const localRef = useRef<HTMLTextAreaElement>(null);
  const defaultHeadingId = useId();
  const titleId = headingId ?? defaultHeadingId;
  const contextLabel = context === "studio" ? "Studio" : "Portfolio";
  const {
    badge = <ChatContextBadge label={contextLabel} />,
    hint = defaultHint,
    inputRef = localRef,
    className: composerClassName,
    ...composerProps
  } = composer;

  return (
    <section
      aria-labelledby={started ? undefined : titleId}
      className={cn(
        "@container mx-auto w-full max-w-[774px] min-w-0 rounded-2xl border border-border bg-background text-foreground",
        fit && "h-full min-h-0 overflow-y-auto",
        className,
      )}
      data-context={context}
      data-slot="chat-window"
      data-started={started}
    >
      <div
        className={cn("flex min-w-0 flex-col gap-6 px-4 py-6 @min-[600px]:px-6", fit && "h-full")}
      >
        {started ? (
          <section
            aria-label={threadLabel}
            className={cn(
              "grid min-w-0 grid-cols-1 content-start gap-3.5",
              fit && "min-h-0 flex-1 overflow-y-auto overscroll-contain pe-1",
            )}
            data-slot="chat-window-thread"
            ref={threadRef}
            tabIndex={fit ? 0 : undefined}
          >
            {children}
          </section>
        ) : (
          <ChatWindowIntro
            context={context}
            description={description}
            eyebrow={eyebrow}
            headingLevel={headingLevel}
            title={title}
            titleAccent={titleAccent}
            titleId={titleId}
          />
        )}

        <ChatComposer
          {...composerProps}
          badge={badge}
          className={cn("shrink-0", composerClassName)}
          hint={hint}
          inputRef={inputRef}
          layout="stacked"
        />

        {status && <div className="shrink-0 text-center text-sm">{status}</div>}
        {!started && (
          <ChatStarters
            context={context}
            disabled={composer.disabled || composer.busy}
            label={startersLabel}
            onPick={(prompt) => {
              composer.onChange(prompt);
              inputRef.current?.focus();
            }}
            starters={starters}
            value={composer.value}
          />
        )}
        {note ? (
          <ChatNote
            className="mx-auto min-h-6 shrink-0 justify-center"
            details={footer}
            detailsLabel={detailsLabel}
            note={note}
          />
        ) : (
          footer && (
            <div className="shrink-0 text-center text-xs text-muted-foreground">{footer}</div>
          )
        )}
      </div>
    </section>
  );
}
