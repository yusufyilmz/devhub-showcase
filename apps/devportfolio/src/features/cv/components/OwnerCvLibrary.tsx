"use client";

import { type ReactNode, useMemo } from "react";

import { type CvLibrary, CvLibraryProvider } from "@internal/runtime/studio";

import { loadCvLibraryAction, saveCvLibraryAction } from "../../../app/api/cv-variants/actions";

export function OwnerCvLibrary({
  profileId,
  children,
}: {
  profileId: string;
  children: ReactNode;
}) {
  const library = useMemo<CvLibrary>(
    () => ({
      load: () => loadCvLibraryAction(profileId),
      save: (input) => saveCvLibraryAction(profileId, input),
    }),
    [profileId],
  );
  return (
    <CvLibraryProvider key={profileId} library={library}>
      {children}
    </CvLibraryProvider>
  );
}
