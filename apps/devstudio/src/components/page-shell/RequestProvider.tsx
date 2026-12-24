"use client";

import type { ReactNode } from "react";

import { defaultStudioRequest, RequestContext, type StudioRequest } from "./studio-request-context";

/** Supplies the Studio request details; falls back to the default request. */
export function RequestProvider({
  children,
  request,
}: {
  children: ReactNode;
  request?: StudioRequest;
}) {
  return (
    <RequestContext.Provider value={request ?? defaultStudioRequest}>
      {children}
    </RequestContext.Provider>
  );
}
