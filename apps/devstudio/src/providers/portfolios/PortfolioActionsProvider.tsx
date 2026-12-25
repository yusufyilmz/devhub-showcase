"use client";

import type { ReactNode } from "react";

import { type PortfolioActions, PortfolioActionsContext } from "./portfolio-actions-context";

/** Supplies the app's PortfolioActions to the editors below it. */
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
