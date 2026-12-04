"use client";
import { useCallback } from "react";

import type { PortfolioProfile } from "@shared/config";
import { urls } from "@shared/config/urls";
import type { CvVariant } from "@shared/lib/profiles";
import { useStudioRequest } from "@shared/runtime/studio";
import { useCvLibrary } from "@shared/ui/providers";

import { CvVersionsEditor } from "../../../portfolio/components/index";

const downloadHref = (id: string) => `${urls.studio.cvVariants()}/${encodeURIComponent(id)}/pdf`;
export function PrivateCvVersions({
  profile,
  sourceRevision,
}: {
  profile: PortfolioProfile;
  sourceRevision: number;
}) {
  const request = useStudioRequest();
  const library = useCvLibrary();
  const load = useCallback(async () => {
    const result = await library.load();
    if (!result.ok) throw new Error(result.error);
    return { revision: result.revision, variants: result.variants };
  }, [library]);
  const save = useCallback(
    async (next: { revision: number; variants: CvVariant[] }) => {
      const result = await library.save(next);
      if (!result.ok)
        throw new Error(result.error || "Could not save CV versions. Your local changes remain.");
      return { revision: result.revision, variants: result.variants };
    },
    [library],
  );
  const requestInterviewPrep = useCallback<
    NonNullable<React.ComponentProps<typeof CvVersionsEditor>["requestInterviewPrep"]>
  >(
    async (input, signal) => {
      const response = await request(urls.studio.interviewPrep(), {
        body: JSON.stringify({ ...input, requestId: crypto.randomUUID() }),
        headers: { "Content-Type": "application/json" },
        method: "POST",
        signal,
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error ?? "Interview prep is unavailable.");
      return data;
    },
    [request],
  );
  return (
    <CvVersionsEditor
      downloadHref={downloadHref}
      load={load}
      profile={profile}
      requestInterviewPrep={requestInterviewPrep}
      save={save}
      sourceRevision={sourceRevision}
    />
  );
}
