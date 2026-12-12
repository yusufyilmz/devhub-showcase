import { type ReactNode, useState } from "react";

import { Button, buttonVariants } from "../actions/button";
import { ThemeScope } from "../theme/theme-scope";
import { Typography } from "../typography/typography";
import { AgentCompanion } from "./agent-companion";
import { AgentNotice } from "./agent-notice";
import { AIComposer, type AIComposerStatus } from "./ai-composer";
import { AISuggestionCard } from "./ai-suggestion-card";
import { AssistantFeedback } from "./assistant-feedback";
import { AssistantFeedbackItem } from "./assistant-feedback-item";
import { AssistantProposal } from "./assistant-proposal";
import { ChatBubble } from "./chat-bubble";
import { ChatComposer } from "./chat-composer";
import { ChatContextBadge } from "./chat-context-badge";
import { ChatMessageBubble } from "./chat-message-bubble";
import { ChatNote } from "./chat-note";
import { ChatTyping } from "./chat-typing";
import { ChatTypingIndicator } from "./chat-typing-indicator";
import { ChatWindow } from "./chat-window";
import { PublishedSources } from "./published-sources";

/*
 * Chat review boards from Figma, page "02.16 - UI / Chat":
 * 05 · Assistant review and sources (2768:3785), 06 · Existing theme, interaction and access
 * reviews (2768:3786) and 07 · Chat interaction and motion review (2768:3364).
 */

const proposal = {
  currentCopy: "Seasonal plates and a table worth lingering over.",
  draftNote: "Nothing is published or saved automatically.",
  suggestedCopy: "Pull up a chair. We cook what the season brings, and there is no rush to leave.",
};

function Column({ children, title }: { children: ReactNode; title: string }) {
  return (
    <section className="grid content-start gap-md">
      <Typography as="h3" className="text-sm font-semibold text-foreground" variant="inherit">
        {title}
      </Typography>
      {children}
    </section>
  );
}

function Panel({ children, label }: { children: ReactNode; label: string }) {
  return (
    <div className="grid content-start gap-md rounded-xl border border-border bg-background p-md text-foreground">
      <span className="text-xs text-muted-foreground">{label}</span>
      {children}
    </div>
  );
}

const studioBadge = <ChatContextBadge label="Studio" />;

/* 07 · Composer: send, stop and restore a draft. */
function ComposerSendStop() {
  const [value, setValue] = useState("Help me organize my portfolio.");
  const [busy, setBusy] = useState(false);
  const [saved, setSaved] = useState<string>();
  return (
    <Column title="Composer · send / stop">
      <ChatComposer
        badge={studioBadge}
        busy={busy}
        label="Message Studio"
        onChange={setValue}
        onStop={() => setBusy(false)}
        onSubmit={() => {
          setSaved(value);
          setValue("");
          setBusy(true);
        }}
        placeholder="What would you like to create?"
        value={value}
      />
      <div className="flex flex-wrap gap-sm">
        <Button
          disabled={busy || !value}
          onClick={() => {
            setSaved(value);
            setValue("");
            setBusy(true);
          }}
          size="sm"
          variant="secondary"
        >
          Simulate send
        </Button>
        <Button disabled={!busy} onClick={() => setBusy(false)} size="sm" variant="secondary">
          Simulate stop
        </Button>
        <Button
          disabled={!saved || busy}
          onClick={() => setValue(saved ?? "")}
          size="sm"
          variant="secondary"
        >
          Restore draft specimen
        </Button>
      </div>
    </Column>
  );
}

/* 07 · AI prompt: generation, error and retry. */
function PromptGeneration() {
  const [value, setValue] = useState("Polish the hero copy for my portfolio");
  const [status, setStatus] = useState<AIComposerStatus>("idle");
  return (
    <Column title="AI prompt · generation / error">
      <AIComposer
        errorMessage="The request failed. Your prompt is saved."
        footnote="Preview mode · nothing is published"
        onChange={setValue}
        onRetry={() => setStatus("generating")}
        onSubmit={() => setStatus("generating")}
        scope="Studio"
        status={status}
        value={value}
      />
      <div className="flex flex-wrap gap-sm">
        <Button onClick={() => setStatus("generating")} size="sm" variant="secondary">
          Simulate request
        </Button>
        <Button onClick={() => setStatus("error")} size="sm" variant="secondary">
          Simulate error
        </Button>
        <Button onClick={() => setStatus("idle")} size="sm" variant="secondary">
          Simulate retry
        </Button>
      </div>
    </Column>
  );
}

/* 07 · Agent notice: dismiss it and bring it back. */
function NoticePresence() {
  const [open, setOpen] = useState(true);
  return (
    <Column title="Agent notice · presence">
      {open ? (
        <AgentNotice
          actionLabel="Open workspace"
          arriving
          message="Want to work on your portfolio? Open your workspace to edit your profile and CV in one place."
          onDismiss={() => setOpen(false)}
          title="Your private workspace"
          type="notification"
        />
      ) : (
        <Button onClick={() => setOpen(true)} size="sm" variant="secondary">
          Show notice specimen
        </Button>
      )}
    </Column>
  );
}

function Conversation({ compact = false }: { compact?: boolean }) {
  const [value, setValue] = useState("");
  const [messages, setMessages] = useState<{ id: number; text: string }[]>([]);
  return (
    <ChatWindow
      className="mx-0"
      composer={{
        hint: compact ? null : undefined,
        label: "Continue the conversation",
        onChange: setValue,
        onSubmit: () => {
          setMessages((items) => [...items, { id: items.length, text: value }]);
          setValue("");
        },
        placeholder: "Continue the conversation…",
        value,
      }}
      note="You review every change before it is saved."
      started
      threadLabel={compact ? "Compact conversation" : "Desktop conversation"}
      title="Conversation"
    >
      <ChatBubble className="w-full max-w-80" variant="sent">
        Could you help me polish my summary?
      </ChatBubble>
      <ChatBubble className="w-full max-w-80" variant="received">
        Of course. We can work from your existing experience.
      </ChatBubble>
      {messages.map((message) => (
        <ChatBubble arriving className="w-full max-w-80" key={message.id} variant="sent">
          {message.text}
        </ChatBubble>
      ))}
      <ChatTyping bubble className="justify-self-start" />
    </ChatWindow>
  );
}

/* 07 · The same conversation in Light desktop and Dark compact. */
function ReviewProposal({ compact = false }: { compact?: boolean }) {
  const [status, setStatus] = useState("Not applied");
  return (
    <AssistantProposal
      {...proposal}
      className={compact ? "w-full max-w-[352px]" : undefined}
      layout={compact ? "stacked-comparison" : "comparison"}
      onApply={() => setStatus("Applied to draft")}
      onDiscard={() => setStatus("Discarded")}
      onEdit={() => setStatus("Editing draft")}
      status={<span role="status">{status}</span>}
    />
  );
}

function ThemedConversations() {
  const [reviewing, setReviewing] = useState(false);
  const [showNotice, setShowNotice] = useState(true);
  return (
    <div className="grid min-w-0 grid-cols-1 items-start gap-lg min-[1440px]:grid-cols-[minmax(0,934px)_440px]">
      <ThemeScope
        className="grid w-full max-w-[934px] min-w-0 grid-cols-1 gap-5 rounded-2xl border border-border bg-background p-3 text-foreground sm:p-6"
        mode="light"
      >
        <span className="text-lg leading-[26px] font-semibold text-foreground">
          Light · desktop
        </span>
        <Conversation />
        <ReviewProposal />
        <ul className="w-full max-w-[468px]">
          <AssistantFeedbackItem
            field="Summary"
            issue="No audience supplied"
            onEdit={() => setReviewing(true)}
            recommendation="Describe who benefits from your work."
            resolution="needs-input"
          />
        </ul>
        {reviewing && (
          <Typography as="p" role="status" variant="inherit">
            Reviewing summary
          </Typography>
        )}
      </ThemeScope>
      <ThemeScope
        className="grid w-full max-w-[440px] min-w-0 grid-cols-1 gap-5 rounded-2xl border border-border bg-background p-3 text-foreground sm:p-6"
        mode="dark"
      >
        <span className="text-lg leading-[26px] font-semibold text-foreground">Dark · compact</span>
        <Conversation compact />
        <AISuggestionCard
          className="min-h-[66px] w-full max-w-[358px]"
          description="Find the right words."
          icon="pen"
          layout="row"
          selected
          title="Refine my summary"
        />
        <ReviewProposal compact />
        {showNotice && (
          <AgentNotice
            actionLabel="Open workspace"
            className="max-w-[280px]"
            message="Want to work on your portfolio? Open your workspace to edit your profile and CV in one place."
            onAction={() => setReviewing(true)}
            onDismiss={() => setShowNotice(false)}
            title="Your private workspace"
            type="notification"
          />
        )}
      </ThemeScope>
    </div>
  );
}

function NewContent() {
  return (
    <>
      <ChatMessageBubble arriving initials="AL" sender="Alex" status="online" time="10:24 AM">
        Of course. We can work from your existing experience.
      </ChatMessageBubble>
      <AgentNotice
        actionLabel="Open workspace"
        arriving
        message="Want to work on your portfolio? Open your workspace to edit your profile and CV in one place."
        title="Your private workspace"
        type="tip"
      />
    </>
  );
}

/* 07 · New content animates only for actual new messages; reduced motion stays still. */
function ContentMotion() {
  return (
    <div className="grid items-start gap-lg sm:grid-cols-2">
      <Column title="New content motion · only on actual new messages">
        <NewContent />
      </Column>
      <div data-animation="none">
        <Column title="Reduced motion: static status">
          <ChatTypingIndicator label="Assistant is typing…" users={["Assistant"]} />
          <NewContent />
          <Typography as="p" className="text-xs text-muted-foreground" variant="inherit">
            Motion preference is independent of theme. Keep text, focus and status visible.
          </Typography>
        </Column>
      </div>
    </div>
  );
}

export function ChatInteractionReview() {
  return (
    <div className="grid gap-xl text-foreground">
      <div className="grid gap-xs">
        <Typography as="h2" className="text-lg font-semibold" variant="inherit">
          Chat · state, visual and motion review
        </Typography>
        <Typography as="p" className="text-xs text-muted-foreground" variant="inherit">
          Simulations show user intent only; actual generation, cancellation, delivery, draft
          persistence and approval remain host-owned.
        </Typography>
      </div>
      <div className="grid items-start gap-lg md:grid-cols-3">
        <ComposerSendStop />
        <PromptGeneration />
        <NoticePresence />
      </div>
      <ThemedConversations />
      <ContentMotion />
    </div>
  );
}

const feedbackSummary = (
  <AssistantFeedbackItem
    field="Summary"
    issue="No audience supplied"
    recommendation="Describe who benefits from your work."
    resolution="needs-input"
    showEditAction
  />
);

function Sources({ label = "Published sources" }: { label?: string }) {
  return (
    <PublishedSources label={label}>
      {["Projects", "Skills", "Experience"].map((label) => (
        <a
          className={buttonVariants({ size: "sm", variant: "outline" })}
          href={`https://example.com/portfolio#${label.toLowerCase()}`}
          key={label}
        >
          {label}
        </a>
      ))}
    </PublishedSources>
  );
}

/* 05 · Assistant review and sources. */
export function AssistantReviewAndSources() {
  return (
    <div className="grid gap-lg text-foreground">
      <div className="grid min-w-0 grid-cols-1 items-start gap-md xl:grid-cols-[2fr_1fr_1.2fr]">
        <AssistantProposal
          {...proposal}
          layout="comparison"
          status="Not applied"
          title="Proposed change"
        />
        <AssistantProposal
          {...proposal}
          layout="stacked-comparison"
          status="Not applied"
          title="Proposed change"
        />
        <AssistantProposal
          layout="review-content"
          reviewContent={<ChatNote note="Move the warm-up before the first working set." />}
          status="Not applied"
          summary="Suggested change"
          title="Proposed change"
        />
      </div>
      <div className="grid min-w-0 grid-cols-1 items-start gap-md lg:grid-cols-3">
        <ul>{feedbackSummary}</ul>
        <ul>
          <AssistantFeedbackItem
            field="Summary"
            issue="No audience supplied"
            recommendation="Describe who benefits from your work."
            resolution="supported"
            showEditAction
          />
        </ul>
        <div className="grid gap-md">
          <AssistantFeedback heading="Feedback by section">{feedbackSummary}</AssistantFeedback>
          <Sources />
        </div>
      </div>
      <div className="grid min-w-0 grid-cols-1 items-start gap-md lg:grid-cols-3">
        <ThemeScope className="rounded-xl bg-background p-md" mode="dark">
          <Panel label="Comparison · Platform Dark">
            <AssistantProposal
              {...proposal}
              layout="comparison"
              status="Not applied"
              title="Proposed change"
            />
          </Panel>
        </ThemeScope>
        <Panel label="Compact comparison · Light · Türkçe">
          <AssistantProposal
            currentCopy="Mevsimlik tabaklar ve keyifle vakit geçireceğiniz bir sofra."
            currentLabel="Mevcut"
            draftNote="Değişiklikler otomatik kaydedilmez veya yayınlanmaz."
            layout="stacked-comparison"
            status="Uygulanmadı"
            suggestedCopy="Buyurun, soframıza oturun. Mevsimin getirdiklerini pişiriyoruz. Kalkmak için acelemiz yok."
            suggestedLabel="Önerilen"
            title="Önerilen değişiklik"
          />
        </Panel>
        <ThemeScope className="rounded-xl bg-background p-md" mode="dark">
          <Panel label="Apply pending · Platform Dark">
            <AssistantProposal
              {...proposal}
              facts={["Business hours"]}
              layout="stacked-comparison"
              status="Not applied"
              title="Proposed change"
            />
          </Panel>
        </ThemeScope>
      </div>
      <div className="grid min-w-0 grid-cols-1 items-start gap-md lg:grid-cols-3">
        <ThemeScope brand="cyan" className="rounded-xl bg-background p-md" mode="light">
          <Panel label="Review content · Cyan">
            <AssistantProposal
              layout="review-content"
              reviewContent={<ChatNote note="Move the warm-up before the first working set." />}
              status="Not applied"
              summary="Review the details before changing your plan."
              title="Proposed change"
            />
          </Panel>
        </ThemeScope>
        <Panel label="Feedback · Light">
          <AssistantFeedback heading="Feedback by section">
            {feedbackSummary}
            <AssistantFeedbackItem
              field="Summary"
              issue="The first sentence repeats your role."
              recommendation="Lead with the kind of work your audience needs."
              resolution="supported"
            />
          </AssistantFeedback>
        </Panel>
        <ThemeScope className="rounded-xl bg-background p-md" mode="dark">
          <Panel label="Published sources · Platform Dark">
            <Sources label="Published sources in dark mode" />
          </Panel>
        </ThemeScope>
      </div>
    </div>
  );
}

const starters = [
  {
    detail: "Find the right words.",
    icon: "pen",
    prompt: "Help me refine my summary.",
    title: "Refine my summary",
  },
  {
    detail: "Make the work shine.",
    icon: "lines",
    prompt: "Polish the copy on my project pages.",
    title: "Polish project copy",
  },
  {
    detail: "Bring it all together.",
    icon: "layout",
    prompt: "Help me organize my portfolio.",
    title: "Organize my portfolio",
  },
] as const;

function ThemedWindow({
  brand,
  label,
  mode,
}: {
  brand?: "cyan";
  label: string;
  mode: "light" | "dark";
}) {
  const [value, setValue] = useState("");
  return (
    <ThemeScope
      brand={brand}
      className="grid min-w-0 gap-md rounded-xl border border-border bg-background p-md"
      mode={mode}
    >
      <span className="text-xs text-muted-foreground">{label}</span>
      <ChatWindow
        composer={{ badge: studioBadge, onChange: setValue, onSubmit: () => setValue(""), value }}
        description="A creative partner for your corner of the web."
        eyebrow="Studio assistant"
        note="You review every change before it is saved."
        starters={[...starters]}
        startersLabel={`Or try a starter · ${label}`}
        title={
          <>
            <span className="sr-only">{label} · </span>Where would you
          </>
        }
        titleAccent="like to start?"
      />
      <div className="flex justify-end pt-36">
        <AgentCompanion
          notice={
            <AgentNotice
              actionLabel="Open workspace"
              message="Open your workspace to edit your profile and CV in one place."
              title="Your private workspace"
              type="tip"
            />
          }
          placement="inline"
          size={60}
        />
      </div>
    </ThemeScope>
  );
}

/* 06 · Chat theme review: the same chat in Light, Dark and Cyan. */
export function ChatThemeReview() {
  return (
    <div className="grid min-w-0 grid-cols-1 items-start gap-md lg:grid-cols-3">
      <ThemedWindow label="Light · Chat" mode="light" />
      <ThemedWindow label="Dark · Chat" mode="dark" />
      <ThemedWindow brand="cyan" label="Cyan · Chat" mode="light" />
    </div>
  );
}
