"use client";

import type { ReactNode } from "react";
import { createContext, useContext } from "react";

export type AssistantActionResult<T> =
  | ({ ok: true } & T)
  | { ok: false; error: string; status: number };

export type InterviewPrepInput = {
  evidence: { facts: string[]; title: string }[];
  job: string;
  requestId: string;
};

export type InterviewPrepResult = { gaps: string[]; questions: string[]; summary: string };

/**
 * Studio assistant operations supplied by the app. Each call is re-checked on the server against the
 * signed-in owner, the saved revision and the Pro allowance; the client never chooses identity.
 */
export type AssistantActions = {
  status: () => Promise<
    AssistantActionResult<{
      enabled: boolean;
      limit: number;
      usage: number;
      canEdit?: boolean;
      freeRemaining?: number;
    }>
  >;
  question?: (input: {
    message: string;
    requestId: string;
    profileId: string;
  }) => Promise<
    | { ok: true; text: string; remaining: number }
    | { ok: false; reason: "oversize" | "unavailable" | "limit" | "readOnly" }
  >;
  edit?: (input: {
    message: string;
    profileId: string;
    ticket?: string;
    confirm?: boolean;
  }) => Promise<
    | { kind: "preview"; summary: string; ticket: string; destructive: boolean }
    | { kind: "applied"; summary: string }
    | { kind: "denied" | "unavailable" | "unknown" }
    | { kind: "clarify"; summary: string }
  >;
  propose: (
    input: unknown,
  ) => Promise<AssistantActionResult<{ proposal: unknown; revision: number }>>;
  interviewPrep: (
    input: InterviewPrepInput,
  ) => Promise<AssistantActionResult<{ prep: InterviewPrepResult }>>;
};

export const AssistantActionsContext = createContext<AssistantActions | null>(null);

export function useAssistantActions(): AssistantActions {
  const actions = useContext(AssistantActionsContext);
  if (!actions) throw new Error("AssistantActionsProvider is required for the studio assistant.");
  return actions;
}

/** Supplies the app's AssistantActions to the editors below it. */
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
