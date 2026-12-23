"use client";
import { Button } from "../../actions/button";
import { Spinner } from "../../feedback/spinner";
import { SelectField, SelectItem } from "../../forms/select";
import { ProposalComparison } from "../portfolio-controls/ProposalComparison";
import type { RevisionHistoryViewProps } from "./types";
export function RevisionHistory({
  list,
  busy,
  error,
  notice,
  selected,
  onSelect,
  onInspect,
  review,
  stale,
  onRestore,
  onCancel,
}: RevisionHistoryViewProps) {
  return (
    <section
      aria-label="Saved revision history"
      className="editor-card mb-[18px] rounded-[14px] border border-border bg-card p-7 max-[767px]:p-[18px] editor-fields grid grid-cols-2 gap-6 max-[767px]:grid-cols-1 max-[767px]:gap-[18px]"
    >
      <h2>Saved revision history</h2>
      <p>
        Inspect earlier saved work, then restore it into your draft for review. Restoring does not
        save or publish it.
      </p>
      {list && (
        <p>
          Up to {list.retention.count} saved revisions from the last {list.retention.days} days are
          available. Current saved revision: {list.currentRevision}.
        </p>
      )}
      {busy && (
        <p className="flex items-center gap-xs text-sm text-muted-foreground" role="status">
          <Spinner aria-hidden="true" />
          {list ? "Inspecting saved revision…" : "Loading saved revisions…"}
        </p>
      )}
      {error && <p role="alert">{error}</p>}
      {notice && <p role="status">{notice}</p>}
      <fieldset disabled={busy}>
        <legend>Choose saved work</legend>
        <SelectField
          emptyLabel="Choose a revision"
          label="Saved revision"
          onValueChange={onSelect}
          value={selected}
        >
          {list?.revisions.map((item) => (
            <SelectItem key={item.revision} value={String(item.revision)}>
              Revision {item.revision} · {item.created_at}
            </SelectItem>
          ))}
        </SelectField>
        <Button
          disabled={busy || !selected}
          onClick={onInspect}
          size="sm"
          type="button"
          variant="outline"
        >
          Inspect revision
        </Button>
      </fieldset>
      {review && (
        <>
          <h3>Review revision {review.revision}</h3>
          <ProposalComparison after={review.after} before={review.before} />
          {stale && (
            <p role="alert">
              Your draft or saved revision changed. Inspect again against the current draft before
              restoring; reload if another tab saved.
            </p>
          )}
          <Button disabled={busy || stale} onClick={onRestore} type="button">
            Restore reviewed revision to draft
          </Button>
          <Button onClick={onCancel} type="button" variant="outline">
            Cancel restore
          </Button>
        </>
      )}
    </section>
  );
}
