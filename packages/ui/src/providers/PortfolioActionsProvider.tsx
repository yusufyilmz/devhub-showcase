"use client";

import type { ReactNode } from "react";

import { type PortfolioActions, PortfolioActionsContext } from "@shared/runtime/studio";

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
