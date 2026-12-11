import { type ReactNode, useState } from "react";

import { Button } from "../actions/button";
import { ThemeScope } from "../theme/theme-scope";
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
  suggestedCopy: "Pull up a chair. We cook what the season brings, and there is no rush to leave.",
};

function Column({ children, title }: { children: ReactNode; title: string }) {
  return (
    <section className="grid content-start gap-md">
      <h3 className="text-sm font-semibold text-foreground">{title}</h3>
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
        scope={studioBadge}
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
  return (
    <div className="grid gap-md">
      <ChatBubble size="sm" variant="sent">
        Could you help me polish my summary?
      </ChatBubble>
      <ChatBubble size="sm" variant="received">
        Of course. We can work from your existing experience.
      </ChatBubble>
      <ChatTyping bubble />
      <ChatComposer
        badge={studioBadge}
        hint={compact ? undefined : "Enter to send"}
        label="Continue the conversation"
        onChange={setValue}
        onSubmit={() => setValue("")}
        placeholder="Continue the conversation…"
        value={value}
      />
      <ChatNote note="You review every change before it is saved." />
    </div>
  );
}

/* 07 · The same conversation in Light desktop and Dark compact. */
function ThemedConversations() {
  return (
    <div className="grid items-start gap-lg lg:grid-cols-[2fr_1fr]">
      <ThemeScope className="grid gap-md rounded-xl bg-background p-md" mode="light">
        <span className="text-sm font-semibold text-foreground">Light · desktop</span>
        <Conversation />
        <AssistantProposal
          {...proposal}
          layout="comparison"
          status="Not applied"
          title="Proposed change"
        />
        <AssistantFeedbackItem
          field="Summary"
          issue="No audience supplied"
          recommendation="Describe who benefits from your work."
          resolution="needs-input"
          showEditAction
        />
      </ThemeScope>
      <ThemeScope className="grid max-w-sm gap-md rounded-xl bg-background p-md" mode="dark">
        <span className="text-sm font-semibold text-foreground">Dark · compact</span>
        <Conversation compact />
        <AISuggestionCard
          description="Find the right words."
          icon="pen"
          layout="row"
          title="Refine my summary"
        />
        <AssistantProposal
          {...proposal}
          layout="stacked-comparison"
          status="Not applied"
          title="Proposed change"
        />
        <AgentNotice
          actionLabel="Open workspace"
          message="Want to work on your portfolio? Open your workspace to edit your profile and CV in one place."
          title="Your private workspace"
          type="notification"
        />
      </ThemeScope>
    </div>
  );
}

function NewContent() {
  return (
    <>
      <ChatMessageBubble initials="AL" sender="Alex" status="online" time="10:24 AM">
        Of course. We can work from your existing experience.
      </ChatMessageBubble>
      <AgentNotice
        actionLabel="Open workspace"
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
          <p className="text-xs text-muted-foreground">
            Motion preference is independent of theme. Keep text, focus and status visible.
          </p>
        </Column>
      </div>
    </div>
  );
}

export function ChatInteractionReview() {
  return (
    <div className="grid gap-xl text-foreground">
      <div className="grid gap-xs">
        <h2 className="text-lg font-semibold">Chat · state, visual and motion review</h2>
        <p className="text-xs text-muted-foreground">
          Simulations show user intent only; actual generation, cancellation, delivery, draft
          persistence and approval remain host-owned.
        </p>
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

function Sources() {
  return (
    <PublishedSources label="Published sources">
      <Button size="sm" variant="outline">
        Projects
      </Button>
      <Button size="sm" variant="outline">
        Skills
      </Button>
      <Button size="sm" variant="outline">
        Experience
      </Button>
    </PublishedSources>
  );
}

/* 05 · Assistant review and sources. */
export function AssistantReviewAndSources() {
  return (
    <div className="grid gap-lg text-foreground">
      <div className="grid items-start gap-md xl:grid-cols-[2fr_1fr_1.2fr]">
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
      <div className="grid items-start gap-md lg:grid-cols-3">
        {feedbackSummary}
        <AssistantFeedbackItem
          field="Summary"
          issue="No audience supplied"
          recommendation="Describe who benefits from your work."
          resolution="supported"
          showEditAction
        />
        <div className="grid gap-md">
          <AssistantFeedback heading="Feedback by section">{feedbackSummary}</AssistantFeedback>
          <Sources />
        </div>
      </div>
      <div className="grid items-start gap-md lg:grid-cols-3">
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
      <div className="grid items-start gap-md lg:grid-cols-3">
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
            <Sources />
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
        title="Where would you"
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
    <div className="grid items-start gap-md lg:grid-cols-3">
      <ThemedWindow label="Light · Chat" mode="light" />
      <ThemedWindow label="Dark · Chat" mode="dark" />
      <ThemedWindow brand="cyan" label="Cyan · Chat" mode="light" />
    </div>
  );
}
