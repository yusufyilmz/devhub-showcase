"use client";

import type { ReactNode } from "react";

import { type AssistantActions, AssistantActionsContext } from "@shared/runtime/studio";

export function AssistantActionsProvider({
  actions,
  children,
}: {
  actions: AssistantActions;
  children: ReactNode;
}) {
  return (
    <AssistantActionsContext.Provider value={actions}>{children}</AssistantActionsContext.Provider>
  );
}
