"use client";

import { useCallback } from "react";

import { CvSettingsEditor } from "@internal/pageforge/portfolio/cv-settings";
import { RevisionHistory } from "@internal/pageforge/portfolio/revision-history";

import {
  listProfileHistoryAction,
  readProfileRevisionAction,
} from "../../../app/[username]/edit/actions";
import { CvDownloads } from "../../cv/components/CvDownloads";
import { CvVersions } from "../../cv/components/CvVersions";
import { OwnerCvLibrary } from "../../cv/components/OwnerCvLibrary";
import { ProfilePublication } from "../../publication/components/ProfilePublication";
import { publicationActions } from "../../publication/services/actions";
import type { DraftProps } from "../hooks/use-draft";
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
            <OwnerCvLibrary profileId={id}>
              <CvVersions snapshot={saved} />
            </OwnerCvLibrary>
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
