"use client";

import type { ReactNode } from "react";
import { type ComponentProps, useEffect, useRef, useState } from "react";

import { useLocale, useMessages } from "@internal/config/i18n/react";
import { AssistantFeedback, AssistantTools } from "@internal/pageforge/portfolio/assistant";
import { ProposalComparison } from "@internal/pageforge/portfolio/proposal-comparison";
import { chatStorage } from "@internal/runtime/storage";
import { useAssistantActions } from "@internal/runtime/studio";
import type { PortfolioProfile } from "@internal/types";
import {
  type AiEditProposal,
  type AssistantTaskOptions,
  aiEditProposalSchema,
  applyAiEdit,
} from "@internal/types";
import { AssistantProposal } from "@mydevstudio/ui/assistant-proposal";
import { Button } from "@mydevstudio/ui/button";
import { Card } from "@mydevstudio/ui/card";
import { Checkbox } from "@mydevstudio/ui/checkbox";
import { Label as LibraryLabel } from "@mydevstudio/ui/label";
import { Textarea as LibraryTextarea } from "@mydevstudio/ui/textarea";

import { ChatScreen } from "../../chat/ui/ChatScreen";
import { isWorkspaceCommand } from "./account-preference-command";

type Props = {
  initialMessage?: string;
  onNavigate?: (tab: string) => void;
  profile: PortfolioProfile;
  profileId?: string;
  revision: number;
  managed: boolean;
  onChange: (profile: PortfolioProfile) => void;
  chat?: {
    accountMenu?: ReactNode;
    editorHref: string;
    actions?: ReactNode;
    status?: string;
    error?: string;
  };
};
type Review = { proposal: AiEditProposal; baseline: string; revision: number };
// Undefined while checking, null on failure.
type Availability =
  | { canEdit?: boolean; freeRemaining?: number; enabled: boolean; usage: number; limit: number }
  | null
  | undefined;
const accessError = "Could not load assistant access. Check your subscription or try later.";

function nextUtcMidnight() {
  return new Date().setUTCHours(24, 0, 0, 0);
}

function ChatPresentation({
  availability,
  profileId,
  saveError,
  saveStatus,
  error,
  status,
  ...screen
}: Omit<ComponentProps<typeof ChatScreen>, "notice" | "disabled"> & {
  availability: Availability;
  profileId?: string;
  saveError?: string;
  saveStatus?: string;
}) {
  return (
    <ChatScreen
      {...screen}
      disabled={!profileId || availability === undefined}
      error={error || saveError}
      notice={<AssistantNotice availability={availability} />}
      publicGuide={availability?.freeRemaining !== undefined ? "member" : undefined}
      status={saveStatus || status}
    />
  );
}

function AssistantNotice({ availability }: { availability: Availability }) {
  return (
    <>
      <p>
        Portfolio requests send your draft to OpenAI. Review proposals before applying or saving.
      </p>
      <p>Try “Switch to dark theme”, “Move companion right”, or “Resize companion 100”.</p>
      {availability ? (
        <p>
          {availability.usage} / {availability.limit} attempts used.
          {!(availability.canEdit ?? availability.enabled) && (
            <>
              {" "}
              Pro allowance required. <a href="/studio/billing">Manage subscription</a>.
            </>
          )}
        </p>
      ) : (
        <p>{availability === null ? accessError : "Checking assistant access…"}</p>
      )}
    </>
  );
}
export function AiAssistantEditor(props: Props) {
  if (props.managed)
    return (
      <Card asChild layout="plain">
        <section className="editor-card min-w-0 rounded-xl border-0! bg-card p-md">
          <h2>Private AI assistant</h2>
          <p>This assistant is available only in your own portfolio workspace.</p>
        </section>
      </Card>
    );
  return <AssistantWorkspace {...props} />;
}
function AssistantWorkspace({
  profile,
  profileId,
  revision,
  onChange,
  chat,
  onNavigate,
  initialMessage = "",
}: Props) {
  const assistant = useAssistantActions();
  const locale = useLocale();
  const copy = useMessages().chat.companion;
  const clarifications = useRef(0);
  const [pendingEdit, setPendingEdit] = useState<{
    message: string;
    summary: string;
    ticket: string;
    destructive: boolean;
  }>();
  const [retry, setRetry] = useState<{ message: string; requestId?: string }>();
  const [options, setOptions] = useState(false);
  const [applying, setApplying] = useState(false);
  const [availability, setAvailability] = useState<Availability>();
  const [task, setTask] = useState<AssistantTaskOptions | undefined>();
  const [message, setMessage] = useState(initialMessage);
  const words = message.trim() ? message.trim().split(/\s+/u).length : 0;
  const remaining = availability?.freeRemaining;
  const canEdit = availability?.canEdit ?? availability?.enabled;
  const [error, showError] = useState("");
  const [status, setStatus] = useState("");
  const [busy, setBusy] = useState(false);
  const [turns, setTurns] = useState<{ id: number; role: "user" | "assistant"; text: string }[]>(
    [],
  );
  const [review, setReview] = useState<Review | null>(null);
  const [selected, setSelected] = useState<string[]>([]);
  const [undo, setUndo] = useState<{ before: PortfolioProfile; after: string } | null>(null);
  const controller = useRef<AbortController | null>(null);
  useEffect(() => {
    const pending = chatStorage.takePending();
    if (pending) setMessage(pending.slice(0, 4000));
    const request = new AbortController();
    assistant
      .status()
      .then((result) => {
        if (!result.ok) throw new Error(result.error);
        if (!request.signal.aborted) setAvailability(result);
      })
      .catch(() => {
        if (request.signal.aborted) return;
        setAvailability(null);
        showError(accessError);
      });
    return () => {
      request.abort();
      controller.current?.abort();
    };
  }, [assistant]);
  useEffect(() => {
    if (remaining === undefined) return;
    let active = true;
    let timer: number;
    async function refresh() {
      try {
        const result = await assistant.status();
        if (!result.ok) throw new Error(result.error);
        if (!active) return;
        setAvailability(result);
        showError((previous) => (previous === copy.limit ? "" : previous));
      } catch {
        if (active) showError(copy.unavailable);
      } finally {
        if (active) schedule();
      }
    }
    function schedule() {
      timer = window.setTimeout(refresh, nextUtcMidnight() - Date.now() + 100);
    }
    schedule();
    return () => {
      active = false;
      window.clearTimeout(timer);
    };
  }, [assistant, remaining, copy]);
  const current = JSON.stringify(profile);
  const stale = Boolean(review && (review.baseline !== current || review.revision !== revision));
  function recordTurn(role: "user" | "assistant", text: string) {
    if (!chat) return;
    setTurns((previous) => [...previous, { id: previous.length, role, text }]);
    if (role === "user") setMessage("");
  }
  async function proposalFailed(signal: AbortSignal, reason: string, transient = false) {
    // A provider failure may already have consumed this attempt. Never automatically replay it.
    const latest = await assistant.status().catch(() => null);
    if (signal.aborted) return;
    const access = latest?.ok ? latest : null;
    setAvailability(access);
    const retryable =
      chat && transient && message.trim() && access?.enabled && access.usage < access.limit;
    if (chat) {
      setTurns((previous) => previous.slice(0, -1));
      if (retryable) setRetry({ message });
    }
    setMessage(message);
    showError(retryable ? `${reason} ${copy.retryCost}` : reason);
  }
  async function generate() {
    clarifications.current = 0;
    if (!canGenerate(profileId, message, task, busy)) return;
    setBusy(true);
    showError("");
    setStatus("");
    setReview(null);
    const request = new AbortController();
    controller.current = request;
    const baseline = JSON.stringify(profile);
    recordTurn("user", message);
    setRetry(undefined);
    setPendingEdit(undefined);
    try {
      const response = await assistant
        .propose({
          draft: profile,
          message: message.trim() || "Review the selected assistant task.",
          profileId,
          requestId: crypto.randomUUID(),
          revision,
          task,
        })
        .catch(() => ({ error: copy.unavailable, ok: false as const, status: 503 }));
      if (request.signal.aborted) return;
      if (!response.ok) {
        await proposalFailed(request.signal, response.error, response.status >= 500);
        return;
      }
      const proposal = proposalForRevision(response, revision);
      applyAiEdit(profile, proposal);
      setReview({ baseline, proposal, revision });
      recordTurn("assistant", proposal.summary);
      setSelected([]);
      setAvailability((previous) =>
        previous ? { ...previous, usage: previous.usage + 1 } : previous,
      );
    } catch (reason) {
      if (request.signal.aborted) return;
      await proposalFailed(
        request.signal,
        reason instanceof Error ? reason.message : "Could not generate a proposal.",
      );
    } finally {
      if (controller.current === request) {
        controller.current = null;
        setBusy(false);
      }
    }
  }
  function apply() {
    if (!review || stale) return;
    try {
      const result = applyAiEdit(profile, review.proposal, selected);
      setUndo({ after: JSON.stringify(result), before: structuredClone(profile) });
      onChange(result);
      setReview(null);
      setStatus("Applied to your draft. Review your edits, then use Save changes when ready.");
    } catch {
      showError(
        "These selected changes cannot be combined. Select related changes together or generate a new proposal.",
      );
    }
  }
  function validateQuestion(text: string, editing: boolean) {
    if (editing) return copy.readOnly;
    if (!remaining) return copy.limit;
    if (text.split(/\s+/u).length > 80) return copy.oversize;
    if (!assistant.question) return copy.unavailable;
    return undefined;
  }
  async function sendQuestion(
    text: string,
    profileId: string,
    requestId: string,
    signal: AbortSignal,
  ) {
    if (!assistant.question) return;
    const resetAt = nextUtcMidnight();
    const result = await assistant.question({ message: text, profileId, requestId });
    if (signal.aborted) return;
    // The server charges the day of the reservation, even if the answer arrives tomorrow.
    if (Date.now() >= resetAt) {
      if (result.ok) return recordTurn("assistant", result.text);
      if (result.reason === "limit") return setMessage(text);
    }
    if (!result.ok) {
      if (result.reason === "limit")
        setAvailability((previous) => previous && { ...previous, freeRemaining: 0 });
      if (result.reason === "unavailable") setRetry({ message: text, requestId });
      return showError(copy[result.reason]);
    }
    setAvailability((previous) => previous && { ...previous, freeRemaining: result.remaining });
    recordTurn("assistant", result.text);
  }
  function clarifyEdit(text: string, summary: string) {
    setMessage(text);
    if (clarifications.current >= 2) return showError(copy.clarify);
    clarifications.current++;
    recordTurn("assistant", summary);
  }
  async function previewEdit(text: string, profileId: string, signal: AbortSignal) {
    if (!assistant.edit) return showError(copy.unavailable);
    const result = await assistant.edit({ message: text, profileId });
    if (signal.aborted) return;
    if (result.kind === "clarify") return clarifyEdit(text, result.summary);
    clarifications.current = 0;
    if (result.kind === "preview") setPendingEdit({ ...result, message: text });
    else if (result.kind === "denied") showError(copy.readOnly);
    else {
      setMessage(text);
      showError(copy.unavailable);
    }
  }
  async function submitChat(replay?: { message: string; requestId?: string }) {
    const text = replay?.message ?? message.trim();
    if (busy || applying || !profileId || !text) return;
    const editing = isWorkspaceCommand(text);
    if (remaining !== undefined) {
      const problem = validateQuestion(text, editing);
      if (problem) return showError(problem);
    } else if (!canEdit) return showError(copy.readOnly);
    else if (!editing) return availability?.enabled ? generate() : showError(copy.unavailable);
    return runRequest(text, profileId, replay?.requestId);
  }
  async function runRequest(text: string, profileId: string, replay?: string) {
    const request = new AbortController();
    controller.current = request;
    const requestId = replay ?? crypto.randomUUID();
    setBusy(true);
    setReview(null);
    setPendingEdit(undefined);
    setOptions(false);
    setRetry(undefined);
    showError("");
    setStatus("");
    if (!replay) recordTurn("user", text);
    try {
      if (remaining !== undefined) await sendQuestion(text, profileId, requestId, request.signal);
      else await previewEdit(text, profileId, request.signal);
    } catch {
      if (!request.signal.aborted) {
        showError(copy.unavailable);
        setRetry({ message: text, requestId });
      }
    } finally {
      if (controller.current === request) {
        controller.current = null;
        setBusy(false);
      }
    }
  }
  async function confirmEdit() {
    if (!pendingEdit || !assistant.edit || !profileId || applying) return;
    setApplying(true);
    try {
      const result = await assistant.edit({
        confirm: true,
        message: pendingEdit.message,
        profileId,
        ticket: pendingEdit.ticket,
      });
      if (result.kind === "clarify") return clarifyEdit(pendingEdit.message, result.summary);
      if (result.kind === "denied") {
        setMessage(pendingEdit.message);
        return showError(copy.reviewAgain);
      }
      if (result.kind !== "applied") throw new Error();
      recordTurn("assistant", `${copy.applied} ${result.summary}`);
      window.dispatchEvent(new Event("studio-preferences-saved"));
    } catch {
      showError(copy.unavailable);
      setMessage(pendingEdit.message);
    } finally {
      setApplying(false);
      setPendingEdit(undefined);
    }
  }
  function renderReview(chat: NonNullable<Props["chat"]>) {
    return pendingEdit ? (
      <div className="grid gap-sm rounded-xl border border-border bg-card p-md">
        <p>{pendingEdit.summary}</p>
        <div className="flex flex-wrap gap-sm">
          <Button
            disabled={applying}
            onClick={confirmEdit}
            variant={pendingEdit.destructive ? "destructive" : "default"}
          >
            {pendingEdit.destructive ? copy.delete : copy.confirm}
          </Button>
          <Button disabled={applying} onClick={() => setPendingEdit(undefined)} variant="outline">
            {copy.cancel}
          </Button>
        </div>
      </div>
    ) : review ? (
      <ProposalReview
        apply={apply}
        discard={() => setReview(null)}
        editorHref={chat?.editorHref}
        onNavigate={onNavigate}
        profile={profile}
        review={review}
        selected={selected}
        setSelected={setSelected}
        stale={stale}
      />
    ) : undefined;
  }
  function renderGuidance() {
    return options ? (
      <div className="flex flex-wrap justify-center gap-xs">
        {[
          "Switch to dark theme",
          "Set language tr",
          "Add page site/about titled About",
          "Rename page site/about to Biography",
          "Delete page site/about",
          "Add section site/about titled Intro",
          "Update section site/about #1 to Work",
          "Delete section site/about #1",
        ].map((command) => (
          <Button
            key={command}
            onClick={() => {
              setMessage(command);
              setOptions(false);
            }}
            size="sm"
            variant="outline"
          >
            {command}
          </Button>
        ))}
      </div>
    ) : remaining !== undefined ? (
      <span className="text-sm">
        {remaining} {remaining === 1 ? copy.oneLeft : copy.free} · {words}/80 {copy.words}{" "}
        <Button href="/studio/billing" variant="link">
          {copy.upgrade}
        </Button>
      </span>
    ) : undefined;
  }
  function renderActions(chat: NonNullable<Props["chat"]>) {
    return remaining !== undefined ? undefined : (
      <>
        {canEdit && assistant.edit && (
          <Button
            aria-expanded={options}
            disabled={busy || applying}
            onClick={() => setOptions(!options)}
            size="sm"
            variant="outline"
          >
            {copy.edit}
          </Button>
        )}
        {chat.actions}
      </>
    );
  }
  function renderChat(chat: NonNullable<Props["chat"]>) {
    return (
      <ChatPresentation
        accountMenu={chat.accountMenu}
        actions={renderActions(chat)}
        availability={availability}
        busy={busy}
        editorHref={chat.editorHref}
        error={error}
        guidance={renderGuidance()}
        locale={locale}
        message={message}
        messages={turns}
        onMessageChange={(value) => {
          setMessage(value);
          setRetry(undefined);
          showError("");
        }}
        onReset={() => {
          if (applying) return;
          clarifications.current = 0;
          setPendingEdit(undefined);
          setRetry(undefined);
          setOptions(false);
          setTurns([]);
          setReview(null);
          setMessage("");
          showError("");
          setStatus("");
        }}
        onRetry={retry ? () => submitChat(retry) : undefined}
        onStop={() => {
          controller.current?.abort();
          const last = turns.at(-1);
          if (last?.role === "user") {
            setMessage(last.text);
            setTurns((previous) => previous.slice(0, -1));
          }
          controller.current = null;
          setBusy(false);
        }}
        onSubmit={() => submitChat()}
        profileId={profileId}
        review={renderReview(chat)}
        saveError={chat.error}
        saveStatus={chat.status}
        status={status}
      />
    );
  }
  if (chat) return renderChat(chat);
  return (
    <Card asChild layout="plain">
      <section className="editor-card min-w-0 rounded-xl border-0! bg-card p-md">
        <h2>Private AI assistant</h2>
        <p>
          Describe how to create or improve your portfolio. Your current draft, including private
          content, is sent to OpenAI. Avoid including secrets. AI can make mistakes; verify every
          proposed change.
        </p>
        <p>
          Proposals never save automatically. Applying changes updates this draft only. Saving a
          published portfolio updates its public page, so review visibility and content first.
        </p>
        {availability && (
          <p>
            Studio assistant attempts: {availability.usage} / {availability.limit} this billing
            period. Failed or uncertain requests also count.
          </p>
        )}
        {availability && !availability.enabled && (
          <p>
            An active Pro subscription assigned to this portfolio, with remaining allowance, is
            required. <a href="/studio/billing">Manage subscription and assignment</a>.
          </p>
        )}
        <AssistantTools
          disabled={busy}
          onChange={(next) => {
            setTask(next);
            setReview(null);
            setSelected([]);
            showError("");
          }}
          profile={profile}
          value={task}
        />
        <LibraryLabel htmlFor="ai-studio-message">What would you like to change?</LibraryLabel>
        <LibraryTextarea
          disabled={busy}
          id="ai-studio-message"
          maxLength={4000}
          onChange={(event) => setMessage(event.target.value)}
          rows={4}
          value={message}
        />
        <Button
          disabled={!availability?.enabled || !canGenerate(profileId, message, task, busy)}
          onClick={generate}
          type="button"
        >
          {busy ? "Preparing proposal…" : "Generate proposal"}
        </Button>
        {busy && <p role="status">Reviewing your draft…</p>}
        {error && <p role="alert">{error}</p>}
        {status && <p role="status">{status}</p>}
        {review && (
          <ProposalReview
            apply={apply}
            discard={() => setReview(null)}
            onNavigate={onNavigate}
            profile={profile}
            review={review}
            selected={selected}
            setSelected={setSelected}
            stale={stale}
          />
        )}
        {undo && (
          <Button
            disabled={busy || undo.after !== current}
            onClick={() => {
              onChange(undo.before);
              setUndo(null);
              setStatus("AI changes undone in your draft.");
            }}
            type="button"
            variant="subtle"
          >
            Undo AI changes
          </Button>
        )}
      </section>
    </Card>
  );
}
function ProposalReview({
  onNavigate,
  editorHref,
  review,
  selected,
  setSelected,
  stale,
  profile,
  apply,
  discard,
}: {
  onNavigate?: (tab: string) => void;
  editorHref?: string;
  review: Review;
  selected: string[];
  setSelected: (selected: string[]) => void;
  stale: boolean;
  profile: PortfolioProfile;
  apply: () => void;
  discard: () => void;
}) {
  return (
    <AssistantProposal
      layout="review-content"
      reviewContent={
        <>
          <AssistantFeedback
            editorHref={editorHref}
            feedback={review.proposal.feedback ?? []}
            onNavigate={onNavigate}
          />
          {stale && (
            <p role="alert">
              Your draft or saved revision changed. Generate a fresh proposal before applying.
            </p>
          )}
          <p>
            Accept the fields you want. Unchecked fields are rejected and stay unchanged. Applying
            only updates this draft.
          </p>
          <p>
            {selected.length} of {review.proposal.changes.length} fields accepted
          </p>
          <Button
            disabled={stale}
            onClick={() => setSelected(review.proposal.changes.map((change) => change.field))}
            type="button"
            variant="outline"
          >
            Accept all proposed changes
          </Button>
          <Button disabled={stale} onClick={() => setSelected([])} type="button" variant="outline">
            Reject all proposed changes
          </Button>
          {review.proposal.changes.map((change) => (
            <div className="proposal-change border-b border-border/60 py-md" key={change.field}>
              <LibraryLabel>
                <Checkbox
                  checked={selected.includes(change.field)}
                  disabled={stale}
                  onCheckedChange={(checked) =>
                    setSelected(
                      checked === true
                        ? [...selected, change.field]
                        : selected.filter((field) => field !== change.field),
                    )
                  }
                />
                {change.field}
              </LibraryLabel>
              <p>{change.reason}</p>
              <ProposalComparison after={JSON.parse(change.value)} before={profile[change.field]} />
            </div>
          ))}
          <Button disabled={stale || selected.length === 0} onClick={apply} type="button">
            Apply selected changes to draft
          </Button>{" "}
          <Button onClick={discard} type="button" variant="subtle">
            Discard proposal
          </Button>
        </>
      }
      summary={review.proposal.summary}
      title="Review proposed changes"
    />
  );
}

function proposalForRevision(data: { revision?: number; proposal: unknown }, revision: number) {
  if (data.revision !== revision)
    throw new Error("The proposal revision does not match this draft. Generate a fresh proposal.");
  return aiEditProposalSchema.parse(data.proposal);
}

function canGenerate(
  profileId: string | undefined,
  message: string,
  task: AssistantTaskOptions | undefined,
  busy: boolean,
) {
  const sourceReady = task?.kind !== "writing" || task.field === "summary" || Boolean(task.itemId);
  return Boolean(profileId && (message.trim() || task) && !busy && sourceReady);
}
