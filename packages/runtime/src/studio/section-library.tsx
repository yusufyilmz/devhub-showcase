"use client";

import { createContext, useContext } from "react";

import type { SavedSectionTemplate } from "@shared/config";
import type { SectionLibraryResult } from "@shared/lib/section-templates";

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
