"use client";
import { useCallback } from "react";

import type { PortfolioProfile } from "@shared/config";
import { usePortfolioActions } from "@shared/runtime/studio";

import { RevisionHistory } from "../../../portfolio/components/index";
export function OwnerRevisionHistory({
  profile,
  managedId,
  revision,
  onChange,
}: {
  managedId?: string;
  profile: PortfolioProfile;
  revision: number;
  onChange: (profile: PortfolioProfile) => void;
}) {
  const { history } = usePortfolioActions();
  const load = useCallback(async () => {
    const result = await history.list(managedId);
    if (!result.ok) throw new Error(result.error);
    return result;
  }, [history, managedId]);
  const read = useCallback(
    async (value: number) => {
      const result = await history.read(value, managedId);
      if (!result.ok) throw new Error(result.error);
      return result;
    },
    [history, managedId],
  );
  return (
    <RevisionHistory
      load={load}
      onChange={onChange}
      profile={profile}
      read={read}
      revision={revision}
    />
  );
}
