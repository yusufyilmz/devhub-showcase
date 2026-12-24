"use client";

import { useLayoutEffect, useRef, useState } from "react";

import { useMessages } from "@internal/config/i18n/react";
import type { PageForgeSectionDraft } from "@internal/types/page";
import { AssistantProposal } from "@mystudio/ui/assistant-proposal";
import { Button } from "@mystudio/ui/button";
import { TextField } from "@mystudio/ui/text-field";

import { applySectionCommands } from "../../document/sections/commands";
import type { BlockTextName } from "../../document/sections/copy-fields";

type Suggestion = {
  body: string;
  heading: string;
  missingFacts: string[];
  services: { title: string; body: string }[];
  summary: string;
  ticket: string;
};
type Failure = { error: "changed" | "unavailable" };
export type SectionAssistant = {
  propose: (input: {
    prompt: string;
    revision: number;
    requestId: string;
    selected?: {
      id: string;
      title: string;
      description?: string;
      text?: { blockId: string; name: BlockTextName; value: string };
    };
  }) => Promise<Suggestion | Failure>;
  accept: (ticket: string) => Promise<{ section: PageForgeSectionDraft } | Failure>;
};

type Props = {
  assistant: SectionAssistant;
  revision: number;
  section?: PageForgeSectionDraft;
  onApply: (next: PageForgeSectionDraft) => void;
};

export function SectionProposalReview(props: Props) {
  // Navigation or a newer draft dismisses any outstanding review.
  return <ReviewForm key={JSON.stringify([props.revision, props.section])} {...props} />;
}

function approvedSection(
  reviewed: Suggestion,
  approved: PageForgeSectionDraft,
  current?: PageForgeSectionDraft,
) {
  if (
    approved.document.header?.title !== reviewed.heading ||
    (current && current.id !== approved.id)
  )
    throw new Error("Unmatched review");
  // The server validated the saved record. Keep all other unsaved local edits.
  return current
    ? applySectionCommands(current, [
        { fields: { header: { title: reviewed.heading } }, type: "set" },
      ])
    : approved;
}

function SuggestedContent({ review }: { review: Suggestion }) {
  return (
    <div className="grid gap-sm">
      <strong>{review.heading}</strong>
      {review.body && <p>{review.body}</p>}
      {review.services.length > 0 && (
        <p className="whitespace-pre-line">
          {review.services.map(({ title, body }) => `${title} — ${body}`).join("\n")}
        </p>
      )}
    </div>
  );
}

function ReviewForm({ assistant, revision, section, onApply }: Props) {
  const labels = useMessages().studio.sectionProposal;
  const [prompt, setPrompt] = useState<string>();
  const [review, setReview] = useState<Suggestion>();
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<Failure["error"]>();
  const active = useRef(0);
  const title = section?.document.header?.title ?? "";
  function discard() {
    active.current++;
    setPending(false);
    setError(undefined);
    setReview(undefined);
    setPrompt(undefined);
  }
  useLayoutEffect(() => {
    return () => {
      active.current++;
    };
  }, []);

  async function submit() {
    if (pending || !prompt?.trim()) return;
    const token = ++active.current;
    setPending(true);
    setError(undefined);
    try {
      if (!review) {
        const result = await assistant.propose({
          prompt: prompt.trim(),
          requestId: crypto.randomUUID(),
          revision,
          selected: section && { id: section.id, title },
        });
        if (token !== active.current) return;
        if ("error" in result) setError(result.error);
        else setReview(result);
        return;
      }
      const result = await assistant.accept(review.ticket);
      if (token !== active.current) return;
      if ("error" in result) {
        setReview(undefined);
        setError(result.error);
        return;
      }
      const next = approvedSection(review, result.section, section);
      discard();
      onApply(next);
    } catch {
      if (token === active.current) setError("unavailable");
    } finally {
      if (token === active.current) setPending(false);
    }
  }

  if (prompt === undefined)
    return (
      <Button onClick={() => setPrompt("")} variant="outline">
        {section ? labels.edit : labels.create}
      </Button>
    );

  return (
    <div className="grid min-w-0 gap-sm text-sm">
      {review ? (
        <>
          <AssistantProposal
            currentCopy={title || labels.empty}
            currentLabel={labels.current}
            draftNote={labels.note}
            layout={section ? "stacked-comparison" : "review-content"}
            reviewContent={<SuggestedContent review={review} />}
            status={labels.status}
            suggestedCopy={review.heading}
            suggestedLabel={labels.suggested}
            summary={review.summary}
            title={labels.review}
          />
          {review.missingFacts.length > 0 && (
            <div className="wrap-anywhere">
              <strong>{labels.facts}</strong>
              <p>{review.missingFacts.join(" · ")}</p>
            </div>
          )}
        </>
      ) : (
        <TextField
          className="min-h-16"
          disabled={pending}
          helperText={labels.usage}
          label={section ? labels.editPrompt : labels.createPrompt}
          maxLength={4000}
          onChange={(e) => setPrompt(e.target.value)}
          textarea
          value={prompt}
        />
      )}
      {error && <p role="alert">{labels[error]}</p>}
      {pending && <p role="status">{review ? labels.validating : labels.pending}</p>}
      <Button disabled={pending || !prompt.trim()} onClick={submit}>
        {review ? (section ? labels.apply : labels.add) : labels.generate}
      </Button>
      <Button onClick={discard} variant="ghost">
        {review ? labels.discard : labels.cancel}
      </Button>
    </div>
  );
}
