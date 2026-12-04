"use client";

import { createContext, type ReactNode, useContext } from "react";

import type {
  PublicationChangeResult,
  PublicationStatusResult,
} from "@shared/lib/portfolio-publication";
import type {
  ProfileHistoryListResult,
  ProfileHistoryReadResult,
} from "@shared/lib/profile-history";

export type PublicationChangeInput = {
  publish: boolean;
  revision: number;
  password?: string;
};

/**
 * Server-backed publication and revision-history operations supplied by the app. `managedId` is
 * only a lookup key; the app's service re-checks manager access for every call.
 */
export type PortfolioActions = {
  publication: {
    load: (managedId?: string) => Promise<PublicationStatusResult>;
    change: (
      managedId: string | undefined,
      input: PublicationChangeInput,
    ) => Promise<PublicationChangeResult>;
  };
  history: {
    list: (managedId?: string) => Promise<ProfileHistoryListResult>;
    read: (revision: number, managedId?: string) => Promise<ProfileHistoryReadResult>;
  };
};

const PortfolioActionsContext = createContext<PortfolioActions | null>(null);

export function PortfolioActionsProvider({
  actions,
  children,
}: {
  actions: PortfolioActions;
  children: ReactNode;
}) {
  return (
    <PortfolioActionsContext.Provider value={actions}>{children}</PortfolioActionsContext.Provider>
  );
}

export function usePortfolioActions(): PortfolioActions {
  const actions = useContext(PortfolioActionsContext);
  if (!actions)
    throw new Error("PortfolioActionsProvider is required for publication and revision history.");
  return actions;
}
