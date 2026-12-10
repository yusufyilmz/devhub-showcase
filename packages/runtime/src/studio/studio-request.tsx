"use client";

import type { ReactNode } from "react";
import { createContext, useContext } from "react";

export type StudioRequest = (input: string, init?: RequestInit) => Promise<Response>;

export const defaultStudioRequest: StudioRequest = (input, init) => fetch(input, init);

export const StudioRequestContext = createContext<StudioRequest | null>(null);

export function useStudioRequest(): StudioRequest {
  const request = useContext(StudioRequestContext);
  return request ?? defaultStudioRequest;
}

/** Supplies the Studio request details; falls back to the default request. */
export function StudioRequestProvider({
  children,
  request,
}: {
  children: ReactNode;
  request?: StudioRequest;
}) {
  return (
    <StudioRequestContext.Provider value={request ?? defaultStudioRequest}>
      {children}
    </StudioRequestContext.Provider>
  );
}
