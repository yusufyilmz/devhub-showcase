"use client";

import type { ReactNode } from "react";
import { createContext, useContext } from "react";

import type { CvVariant } from "@internal/types";

export type CvLibraryResult =
  | { ok: true; revision: number; variants: CvVariant[] }
  | { ok: false; error: string };

/** Server-backed CV version library operations supplied by the app; the editor never calls URLs itself. */
export type CvLibrary = {
  load: () => Promise<CvLibraryResult>;
  save: (input: { revision: number; variants: CvVariant[] }) => Promise<CvLibraryResult>;
};

export const CvLibraryContext = createContext<CvLibrary | null>(null);

export function useCvLibrary(): CvLibrary {
  const library = useContext(CvLibraryContext);
  if (!library) throw new Error("CvLibraryProvider is required for the CV version library.");
  return library;
}

/** Supplies the app's CvLibrary to the editors below it. */
export function CvLibraryProvider({
  library,
  children,
}: {
  library: CvLibrary;
  children: ReactNode;
}) {
  return <CvLibraryContext.Provider value={library}>{children}</CvLibraryContext.Provider>;
}
