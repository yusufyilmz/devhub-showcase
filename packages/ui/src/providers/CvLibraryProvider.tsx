"use client";

import { createContext, type ReactNode, useContext } from "react";

import type { CvVariant } from "@shared/lib/profiles";

export type CvLibraryResult =
  | { ok: true; revision: number; variants: CvVariant[] }
  | { ok: false; error: string };

/** Server-backed CV version library operations supplied by the app; the editor never calls URLs itself. */
export type CvLibrary = {
  load: () => Promise<CvLibraryResult>;
  save: (input: { revision: number; variants: CvVariant[] }) => Promise<CvLibraryResult>;
};

const CvLibraryContext = createContext<CvLibrary | null>(null);

export function CvLibraryProvider({
  children,
  library,
}: {
  children: ReactNode;
  library: CvLibrary;
}) {
  return <CvLibraryContext.Provider value={library}>{children}</CvLibraryContext.Provider>;
}

export function useCvLibrary(): CvLibrary {
  const library = useContext(CvLibraryContext);
  if (!library) throw new Error("CvLibraryProvider is required for the CV version library.");
  return library;
}
