"use client";

import "../chat-motion.css";

import { type ReactNode, type Ref, useId, useRef } from "react";

import { EffectLayer } from "../../effects/background/EffectLayers";
import { cn } from "../../styles/cn";
import { Typography } from "../../typography/typography";
import { AssistantGlyph } from "../chat-assistant-glyph";
import { ChatContextBadge } from "../chat-context-badge";
import { ChatInput, type ChatInputProps } from "../chat-input";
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
  composer: Omit<ChatInputProps, "layout">;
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
      <AssistantGlyph className="chat-window-sparkle" size={32} />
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

/** Orbits, dots and a glow behind the chat, centred on the intro. */
function ChatBackdrop({ dimmed }: { dimmed: boolean }) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute inset-0 -z-10 overflow-hidden bg-[radial-gradient(ellipse_670px_445px_at_50%_105px,color-mix(in_srgb,var(--primary)_16%,transparent),color-mix(in_srgb,var(--primary)_8%,transparent)_43%,transparent)] [mask-composite:intersect] [mask-image:linear-gradient(to_bottom,transparent,black_96px),linear-gradient(to_right,transparent,black_15%,black_85%,transparent)]",
        dimmed && "opacity-55",
      )}
    >
      <EffectLayer effect="milky-way" />
    </div>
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
        "@container relative isolate mx-auto w-full min-w-0 text-foreground",
        fit && "flex h-full min-h-0 flex-col overflow-y-auto",
        className,
      )}
      data-context={context}
      data-slot="chat-window"
      data-started={started}
    >
      <ChatBackdrop dimmed={started} />
      <div
        className={cn(
          "mx-auto flex w-full max-w-[774px] min-w-0 flex-col px-4 pb-6 @min-[600px]:px-6",
          started ? "gap-2 pt-2" : "gap-6 pt-[clamp(24px,7.5vh,72px)]",
          fit && "min-h-0 flex-1",
        )}
      >
        <div
          className={cn(
            "flex min-w-0 flex-col",
            started ? "gap-1.5" : "gap-6",
            started && fit && "min-h-0 flex-1",
          )}
        >
          {started ? (
            <section
              aria-label={threadLabel}
              className={cn(
                "grid min-w-0 grid-cols-1 content-start gap-3.5",
                fit &&
                  "min-h-0 flex-1 overflow-y-auto overscroll-contain pe-1 pb-0.5 [--scroll-fade-reveal:0.625rem] [--scroll-fade-size:0.625rem] supports-[animation-timeline:scroll()]:scroll-fade-y",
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

          <ChatInput
            {...composerProps}
            badge={badge}
            className={cn("shrink-0", composerClassName)}
            hint={hint}
            inputRef={inputRef}
            layout="stacked"
          />
        </div>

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
            className="mx-auto shrink-0 items-center text-center"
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
