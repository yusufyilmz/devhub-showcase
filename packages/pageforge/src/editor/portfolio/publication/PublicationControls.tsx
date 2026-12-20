"use client";
import { useEffect, useState } from "react";

import { projectPublicProfile } from "@internal/types";
import { PublicationControls as Controls } from "@mydevstudio/ui/portfolio";

import { PublicationSchedule } from "./PublicationSchedule";
import type { PublicationProps, PublicationStatus } from "./types";

/** Publication is an explicit action against the current saved revision. */
export function PublicationControls({
  revision,
  publicOrigin,
  confirmWithdrawal,
  profile,
  dirty,
  disabled,
  load,
  change,
  onChanged,
  scheduling,
}: PublicationProps) {
  const [status, setStatus] = useState<PublicationStatus | null>(null);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [review, setReview] = useState(false);
  const [password, setPassword] = useState("");
  useEffect(() => {
    let active = true;
    setStatus(null);
    setReview(false);
    load()
      .then((value) => {
        if (active) setStatus(value);
      })
      .catch(() => {
        if (active) setError("Could not read publication status. Refresh before publishing.");
      });
    return () => {
      active = false;
    };
  }, [load]);
  const stale = status?.currentRevision !== revision;
  async function update(publish: boolean) {
    setBusy(true);
    setError("");
    let changed = false;
    try {
      if (publish && password && profile.publicationVisibility === "password")
        await change(publish, revision, password);
      else await change(publish, revision);
      setPassword("");
      changed = true;
      onChanged(publish);
      setStatus(await load());
      setReview(false);
    } catch (reason) {
      setError(
        changed
          ? "Publication request completed, but status could not be verified. Refresh before trying again."
          : reason instanceof Error
            ? reason.message
            : "Publication failed. Your saved draft is unchanged.",
      );
      setReview(false);
      setStatus(null);
    } finally {
      setBusy(false);
    }
  }
  const blocked = disabled || busy || dirty || !status || stale;
  const refresh = async () => {
    setBusy(true);
    setError("");
    setReview(false);
    try {
      setStatus(await load());
    } catch {
      setStatus(null);
      setError("Could not read publication status.");
    } finally {
      setBusy(false);
    }
  };
  const requiresPassword = profile.publicationVisibility === "password";
  return (
    <Controls
      blocked={blocked}
      busy={busy}
      comparison={
        review
          ? {
              cv: {
                after: projectPublicProfile(profile, "cv"),
                before: status?.publishedCv ?? null,
              },
              website: {
                after: projectPublicProfile(profile, "website"),
                before: status?.published?.profile ?? null,
              },
            }
          : undefined
      }
      dirty={dirty}
      error={error}
      message={publicationMessage(status)}
      onCancel={() => {
        setReview(false);
        setPassword("");
      }}
      onPasswordChange={setPassword}
      onPublish={() => update(true)}
      onRefresh={refresh}
      onReview={() => setReview(true)}
      onWithdraw={() => {
        if (!confirmWithdrawal || confirmWithdrawal()) update(false);
      }}
      password={password}
      publishDisabled={blocked || (password.length > 0 && password.length < 12)}
      publishedHref={
        status?.published
          ? `${publicOrigin ?? ""}/${encodeURIComponent(status.published.username)}`
          : undefined
      }
      refreshDisabled={disabled || busy}
      requiresPassword={requiresPassword}
      revision={revision}
      schedule={
        scheduling &&
        !requiresPassword && (
          <PublicationSchedule
            blocked={blocked}
            key={`${revision}-${status?.published?.updated_at ?? "private"}`}
            onScheduled={() => setReview(false)}
            reviewing={review}
            revision={revision}
            scheduling={scheduling}
          />
        )
      }
      stale={Boolean(stale && status)}
    />
  );
}
function publicationMessage(status: PublicationStatus | null) {
  if (status?.published)
    return `Published revision ${status.published.revision}. Saving edits keeps this public version unchanged.`;
  return status
    ? "Your saved draft is private until you publish it."
    : "Checking publication status. Refresh if it is unavailable.";
}
