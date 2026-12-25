"use client";

import { useCallback } from "react";

import {
  type CvLibraryActions,
  type CvLibraryResult,
  CvVersionsEditor,
} from "@internal/pageforge/portfolio/cv-versions";
import type { ProfileSnapshot } from "@internal/types";

function unwrap(result: CvLibraryResult) {
  if (!result.ok) throw new Error(result.error);
  return { revision: result.revision, variants: result.variants };
}

export function CvVersions({
  snapshot,
  library,
}: {
  snapshot: ProfileSnapshot;
  /** Keep it stable between renders. */
  library: CvLibraryActions;
}) {
  const load = useCallback(async () => unwrap(await library.load()), [library]);
  const save = useCallback(
    async (next: ReturnType<typeof unwrap>) => unwrap(await library.save(next)),
    [library],
  );
  return (
    <CvVersionsEditor
      downloadHref={(id) => `/api/cv-variants/${encodeURIComponent(id)}/pdf`}
      load={load}
      profile={snapshot.profile}
      save={save}
      sourceRevision={snapshot.revision}
    />
  );
}
