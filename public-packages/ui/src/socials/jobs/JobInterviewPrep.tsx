"use client";
import { Button } from "../../actions/button";
import type { JobInterviewPrepProps } from "./types";

export function JobInterviewPrep({
  pending,
  overLimit,
  onGenerate,
  error,
  prep,
}: JobInterviewPrepProps) {
  return (
    <section aria-label="Interview preparation" className="grid min-w-0 gap-s">
      <p>
        Send the listing and up to ten selected evidence items to the AI provider for a private
        interview brief. This uses one Studio Assistant attempt.
      </p>
      <Button disabled={pending || overLimit} onClick={onGenerate} type="button" variant="outline">
        {pending ? "Preparing…" : "Draft interview prep"}
      </Button>
      {overLimit && <p>Select up to ten items for interview prep.</p>}
      {error && <p role="alert">{error}</p>}
      {prep && (
        <div aria-live="polite">
          <p>{prep.summary}</p>
          <h4>Gaps to verify</h4>
          <p>{prep.gaps.join(" ") || "No specific gaps identified from the supplied evidence."}</p>
          <h4>Practice questions</h4>
          <ol>
            {prep.questions.map((question, index) => (
              // biome-ignore lint/suspicious/noArrayIndexKey: The generated brief is replaced as one result.
              <li key={index}>{question}</li>
            ))}
          </ol>
        </div>
      )}
    </section>
  );
}
