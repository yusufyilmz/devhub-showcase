"use client";
import { useCallback, useMemo } from "react";

import type { PublicationScheduleRecord } from "@internal/pageforge/portfolio/publication";
import { PublicationControls } from "@internal/pageforge/portfolio/publication";
import type { PortfolioProfile } from "@internal/types";

import { usePortfolioActions } from "@/providers/portfolios/portfolio-actions-context";

export function ProfilePublication({
  id,
  profile,
  managed,
  revision,
  dirty,
  disabled,
  onChanged,
}: {
  id?: string;
  profile: PortfolioProfile;
  managed: boolean;
  revision: number;
  dirty: boolean;
  disabled: boolean;
  onChanged: (published: boolean) => void;
}) {
  const { publication, schedule } = usePortfolioActions();
  const managedId = managed ? id : undefined;
  const load = useCallback(async () => {
    const result = await publication.load(managedId);
    if (!result.ok) throw new Error(result.error);
    return result;
  }, [publication, managedId]);
  const change = useCallback(
    async (publish: boolean, revision: number, password?: string) => {
      const result = await publication.change(managedId, {
        publish,
        revision,
        ...(password ? { password } : {}),
      });
      if (!result.ok) throw new Error(result.error);
    },
    [publication, managedId],
  );
  const scheduling = useMemo(() => {
    async function run(input: Parameters<typeof schedule.change>[1]) {
      const result = await schedule.change(managedId, input);
      if (!result.ok) throw new Error(result.error);
      return result.result;
    }
    return {
      cancel: async (scheduleId: string) => {
        await run({ kind: "cancel", scheduleId });
      },
      create: async (runAt: string, timezone: string, revision: number) => {
        await run({ kind: "create", revision, runAt, timezone });
      },
      load: async () => {
        const result = await schedule.load(managedId);
        if (!result.ok) throw new Error(result.error);
        // The shared scheduling service returns the Supabase RPC rows for this profile's schedules.
        return result.result as PublicationScheduleRecord[];
      },
    };
  }, [managedId, schedule]);
  return (
    <PublicationControls
      change={change}
      dirty={dirty}
      disabled={disabled}
      key={revision}
      load={load}
      onChanged={onChanged}
      profile={profile}
      revision={revision}
      scheduling={scheduling}
    />
  );
}
