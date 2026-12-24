"use client";

import { useMemo } from "react";

import type { CvLibraryActions } from "@internal/pageforge/portfolio/cv-versions";
import type { ProfileSnapshot } from "@internal/types";

import { loadCvLibraryAction, saveCvLibraryAction } from "../../../app/api/cv-variants/actions";
import { CvVersions } from "./CvVersions";

/** One owned profile's CV versions, bound to the server actions. */
export function OwnerCvVersions({
  profileId,
  snapshot,
}: {
  profileId: string;
  snapshot: ProfileSnapshot;
}) {
  const library = useMemo<CvLibraryActions>(
    () => ({
      load: () => loadCvLibraryAction(profileId),
      save: (input) => saveCvLibraryAction(profileId, input),
    }),
    [profileId],
  );
  return <CvVersions key={profileId} library={library} snapshot={snapshot} />;
}
