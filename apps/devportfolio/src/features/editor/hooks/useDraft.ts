"use client";
import { useEffect, useRef, useState } from "react";

import { draftStorage } from "@internal/pageforge/drafts";
import { useDraftRecovery, usePortfolioHistory } from "@internal/pageforge/portfolio/editor";
import {
  editCvPath,
  isPlaceholderUsername,
  type PortfolioProfile,
  type ProfileSnapshot,
  usernameSchema,
} from "@internal/types";

import { initialSetup, prepareDraft } from "../../setup/services/setup-draft";

export type DraftProps = {
  initial: ProfileSnapshot & { id: string };
  ownerId: string;
  lang: "en" | "tr";
  saveAction: (input: {
    id: string;
    profile: PortfolioProfile;
    username: string;
    revision: number;
  }) => Promise<
    { ok: true; snapshot: ProfileSnapshot } | { ok: false; error: string; code: string }
  >;
};

function clean(profile: PortfolioProfile) {
  const nonempty = (lines: string[]) => lines.filter((value) => value.trim());
  return {
    ...profile,
    about: nonempty(profile.about),
    experiences: profile.experiences.map((item) => ({
      ...item,
      achievements: nonempty(item.achievements),
    })),
    projects: profile.projects.map((item) => ({ ...item, skills: nonempty(item.skills) })),
    skills: Object.fromEntries(
      Object.entries(profile.skills).map(([key, items]) => [key, nonempty(items)]),
    ),
  };
}

export function useDraft({
  initial,
  ownerId,
  lang,
  saveAction,
  setup = false,
  layout,
}: DraftProps & { setup?: boolean; layout?: string }) {
  const [saved, setSaved] = useState(initial);
  const [username, setUsername] = useState(initial.username ?? "");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const leaving = useRef(false);
  const baseline = setup ? initialSetup(saved.profile, layout) : saved.profile;
  const history = usePortfolioHistory(baseline, busy);
  const { draft, resetDraft } = history;
  const dirty =
    JSON.stringify(draft) !== JSON.stringify(baseline) || username !== (saved.username ?? "");
  const recovery = useDraftRecovery({
    dirty,
    onRestore(value) {
      resetDraft(value.profile);
      setUsername(value.username);
    },
    revision: saved.revision,
    storageKey: draftStorage.key(ownerId, initial.id),
    value: {
      isPublic: saved.isPublic ?? false,
      profile: draft,
      step: setup ? "details" : "done",
      tab: "Profile",
      username,
    },
  });
  const tr = lang === "tr";
  const canSave = !busy && !recovery.stale && !recovery.candidate && (dirty || setup);

  useEffect(() => {
    if (!dirty) return;
    const warn = (event: BeforeUnloadEvent) => {
      if (!leaving.current) event.preventDefault();
    };
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [dirty]);

  function signOut(event: React.FormEvent) {
    if (
      dirty &&
      !window.confirm(
        tr ? "Kaydedilmemiş değişiklikler silinsin mi?" : "Discard unsaved changes and sign out?",
      )
    ) {
      event.preventDefault();
      return;
    }
    leaving.current = true;
    recovery.stop();
    draftStorage.clear();
  }

  function accepted(next: ProfileSnapshot) {
    const handle = next.username ?? username;
    recovery.saved(next.revision);
    resetDraft(next.profile);
    setSaved({ ...next, id: saved.id, username: handle });
    setUsername(handle);
    const path = editCvPath(handle) + (tr ? "?lang=tr" : "");
    if (setup) {
      leaving.current = true;
      recovery.stop();
      window.location.replace(path);
    } else if (handle !== saved.username) {
      window.history.replaceState(null, "", path);
    }
  }

  const invalidHandle =
    !usernameSchema.safeParse(username).success || isPlaceholderUsername(username);
  const saveError = tr
    ? "Taslak kaydedilemedi. Tekrar deneyin."
    : "Could not save your draft. Please retry.";

  async function save() {
    if (!canSave) return;
    if (invalidHandle) {
      setError(
        tr
          ? "Geçerli bir kullanıcı adı seçin."
          : "Choose a valid username with 3–50 letters, numbers or single hyphens.",
      );
      return;
    }
    setError("");
    setBusy(true);
    try {
      const response = await saveAction({
        id: saved.id,
        profile: clean(setup ? prepareDraft(draft) : draft),
        revision: saved.revision,
        username,
      });
      if (!response.ok) {
        if (response.code === "stale") recovery.conflict();
        setError(response.error);
        return;
      }
      accepted(response.snapshot);
    } catch {
      setError(saveError);
    } finally {
      setBusy(false);
    }
  }

  return {
    ...history,
    busy,
    canSave,
    dirty,
    error,
    publicationChanged: (isPublic: boolean) => setSaved((current) => ({ ...current, isPublic })),
    recovery,
    save,
    saved,
    setUsername,
    signOut,
    username,
  };
}
