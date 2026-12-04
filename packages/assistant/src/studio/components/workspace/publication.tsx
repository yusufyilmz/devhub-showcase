"use client";
import { useCallback, useMemo } from "react";

import type { PortfolioProfile } from "@shared/config";
import { urls } from "@shared/config/urls";
import { useStudioRequest } from "@shared/runtime/studio";
import { usePortfolioActions } from "@shared/ui/providers";

import { PublicationControls } from "../../../portfolio/components/index";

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
  const request = useStudioRequest();
  const { publication } = usePortfolioActions();
  const managedId = managed ? id : undefined;
  const endpoint =
    managed && id ? urls.studio.managedPublicationSchedule(id) : urls.studio.publicationSchedule();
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
    const scheduleEndpoint = endpoint;
    async function operation(method: string, body?: unknown) {
      const response = await request(scheduleEndpoint, {
        method,
        ...(body === undefined
          ? {}
          : { body: JSON.stringify(body), headers: { "Content-Type": "application/json" } }),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error);
      return result.result;
    }
    return {
      cancel: async (scheduleId: string) => {
        await operation("DELETE", { scheduleId });
      },
      create: async (runAt: string, timezone: string, revision: number) => {
        await operation("POST", { revision, runAt, timezone });
      },
      load: () => operation("GET"),
    };
  }, [endpoint, request]);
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
