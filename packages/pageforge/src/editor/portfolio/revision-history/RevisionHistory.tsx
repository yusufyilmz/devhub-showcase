"use client";
import { useEffect, useState } from "react";

import { RevisionHistory as HistoryView } from "@mystudio/ui/revision-history";

import type { HistoryList, HistoryRead, RevisionHistoryProps } from "./types";
export function RevisionHistory({ profile, revision, load, read, onChange }: RevisionHistoryProps) {
  const [list, setList] = useState<HistoryList | null>(null);
  const [selected, setSelected] = useState("");
  const [review, setReview] = useState<{ snapshot: HistoryRead; baseline: string } | null>(null);
  const [busy, setBusy] = useState(true);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  useEffect(() => {
    let cancelled = false;
    load()
      .then((value) => {
        if (!cancelled) setList(value);
      })
      .catch(() => {
        if (!cancelled) setError("Saved revision history is unavailable. Your draft is unchanged.");
      })
      .finally(() => {
        if (!cancelled) setBusy(false);
      });
    return () => {
      cancelled = true;
    };
  }, [load]);
  const stale = Boolean(
    review &&
      (review.snapshot.currentRevision !== revision || review.baseline !== JSON.stringify(profile)),
  );
  async function inspect() {
    setBusy(true);
    setError("");
    setNotice("");
    setReview(null);
    const baseline = JSON.stringify(profile);
    try {
      const snapshot = await read(Number(selected));
      setReview({ baseline, snapshot });
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "This revision cannot be restored.");
    } finally {
      setBusy(false);
    }
  }
  return (
    <HistoryView
      busy={busy}
      error={error}
      list={list}
      notice={notice}
      onCancel={() => setReview(null)}
      onInspect={inspect}
      onRestore={() => {
        if (!review || busy || stale) return;
        onChange(structuredClone(review.snapshot.profile));
        setReview(null);
        setNotice("Earlier work restored into this draft. Review it before saving or publishing.");
      }}
      onSelect={(value) => {
        setSelected(value);
        setReview(null);
        setNotice("");
      }}
      review={
        review && {
          after: review.snapshot.profile,
          before: profile,
          revision: review.snapshot.revision,
        }
      }
      selected={selected}
      stale={stale}
    />
  );
}
