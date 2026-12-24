"use client";

import { type ReactNode, useEffect, useState } from "react";

import { Save } from "lucide-react";

import type { ProfileActionResult, ProfileSaveInput } from "@internal/runtime/studio";
import type { ProfileSnapshot } from "@internal/types";
import { editCvPath } from "@internal/types";
import { Button } from "@mystudio/ui/button";

import { AiAssistantEditor } from "./AiAssistantEditor";
import type { AssistantActions } from "./AssistantActions";
import { AssistantActionsProvider } from "./AssistantActions";

type StudioChatProps = {
  initial: ProfileSnapshot;
  accountMenu?: ReactNode;
  returnTo?: string;
  assistantActions: AssistantActions;
  saveProfile: (
    managedId: string | undefined,
    input: ProfileSaveInput,
  ) => Promise<ProfileActionResult>;
};

export function StudioChat(props: StudioChatProps) {
  return <OwnerSession key={props.initial.id} {...props} />;
}

function OwnerSession({
  initial,
  accountMenu,
  returnTo,
  assistantActions,
  saveProfile,
}: StudioChatProps) {
  const [saved, setSaved] = useState(initial);
  const [draft, setDraft] = useState(initial.profile);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [status, setStatus] = useState("");
  const dirty = JSON.stringify(draft) !== JSON.stringify(saved.profile);
  useEffect(() => {
    const warn = (event: BeforeUnloadEvent) => {
      if (dirty) {
        event.preventDefault();
        event.returnValue = "";
      }
    };
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [dirty]);
  async function save() {
    if (saving || !dirty) return;
    setSaving(true);
    setError("");
    setStatus("");
    try {
      const response = await saveProfile(undefined, {
        profile: draft,
        revision: saved.revision,
        ...(saved.username ? { username: saved.username } : {}),
      });
      if (!response.ok) throw new Error(response.error || "Could not save your draft.");
      setSaved(response.snapshot);
      setDraft(response.snapshot.profile);
      setStatus("Saved privately. Publish from the editor to update your public website and CV.");
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "Could not save.");
    } finally {
      setSaving(false);
    }
  }
  return (
    <AssistantActionsProvider actions={assistantActions}>
      <AiAssistantEditor
        chat={{
          accountMenu,
          actions: (
            <Button disabled={!dirty || saving} onClick={save} variant="outline">
              <Save aria-hidden="true" />
              <span className="max-sm:sr-only">{saving ? "Saving…" : "Save draft"}</span>
            </Button>
          ),
          editorHref: returnTo ?? (saved.username ? editCvPath(saved.username) : "/studio"),
          error,
          status,
        }}
        managed={false}
        onChange={setDraft}
        profile={draft}
        profileId={saved.id}
        revision={saved.revision}
      />
    </AssistantActionsProvider>
  );
}
