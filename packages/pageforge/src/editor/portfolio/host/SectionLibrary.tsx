"use client";

import type { ReactNode } from "react";
import { createContext, useContext } from "react";

import type { SavedSectionTemplate, SectionLibraryResult } from "@internal/types";

/** Server-backed section library operations supplied by the app; the editor never calls URLs itself. */
export type SectionLibrary = {
  load: () => Promise<SectionLibraryResult>;
  save: (input: {
    revision: number;
    templates: SavedSectionTemplate[];
  }) => Promise<SectionLibraryResult>;
};

export const SectionLibraryContext = createContext<SectionLibrary | null>(null);

export function useSectionLibrary(): SectionLibrary {
  const library = useContext(SectionLibraryContext);
  if (!library) throw new Error("SectionLibraryProvider is required for the template library.");
  return library;
}

/** Supplies the app's SectionLibrary to the editors below it. */
export function SectionLibraryProvider({
  library,
  children,
}: {
  library: SectionLibrary;
  children: ReactNode;
}) {
  return (
    <SectionLibraryContext.Provider value={library}>{children}</SectionLibraryContext.Provider>
  );
}
