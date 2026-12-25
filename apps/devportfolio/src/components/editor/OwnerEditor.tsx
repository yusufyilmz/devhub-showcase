"use client";

import { useCallback } from "react";

import { CvSettingsEditor } from "@internal/pageforge/portfolio/cv-settings";
import { RevisionHistory } from "@internal/pageforge/portfolio/revision-history";

import { publicationActions } from "@/actions/publication/actions";
import { listProfileHistoryAction, readProfileRevisionAction } from "@/app/[username]/edit/actions";
import { CvDownloads } from "@/components/cv/CvDownloads";
import { OwnerCvVersions } from "@/components/cv/OwnerCvVersions";
import { ProfilePublication } from "@/components/publication/ProfilePublication";
import type { DraftProps } from "@/hooks/editor/useDraft";

import { PortfolioEditor } from "./PortfolioEditor";

export function OwnerEditor(props: DraftProps & { publicOrigin: string; canSchedule: boolean }) {
  const {
    lang,
    publicOrigin,
    initial: { id },
  } = props;
  const load = useCallback(async () => {
    const result = await listProfileHistoryAction(id);
    if (!result.ok) throw new Error(result.error);
    return result;
  }, [id]);
  const read = useCallback(
    async (revision: number) => {
      const result = await readProfileRevisionAction(revision, id);
      if (!result.ok) throw new Error(result.error);
      return result;
    },
    [id],
  );
  return (
    <PortfolioEditor
      {...props}
      tools={{
        history: ({ draft, setDraft, saved }) => (
          <RevisionHistory
            key={saved.revision}
            load={load}
            onChange={setDraft}
            profile={draft}
            read={read}
            revision={saved.revision}
          />
        ),
        pdf: ({ draft, setDraft, saved, dirty }) => (
          <div className="grid min-w-0 gap-md">
            <CvSettingsEditor onChange={setDraft} profile={draft} />
            <CvDownloads dirty={dirty} lang={lang} snapshot={saved} />
            <OwnerCvVersions profileId={id} snapshot={saved} />
          </div>
        ),
        publish: ({ saved, dirty, busy, recovery, publicationChanged }) => (
          <ProfilePublication
            actions={publicationActions}
            canSchedule={props.canSchedule}
            dirty={dirty}
            disabled={busy || recovery.stale || !!recovery.candidate}
            id={id}
            lang={lang}
            onChanged={publicationChanged}
            profile={saved.profile}
            publicOrigin={publicOrigin}
            revision={saved.revision}
            username={saved.username ?? ""}
          />
        ),
      }}
    />
  );
}
