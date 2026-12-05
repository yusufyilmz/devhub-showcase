"use client";

import type { ReactNode } from "react";

import { type SectionLibrary, SectionLibraryContext } from "@shared/runtime/studio";

export function SectionLibraryProvider({
  children,
  library,
}: {
  children: ReactNode;
  library: SectionLibrary;
}) {
  return (
    <SectionLibraryContext.Provider value={library}>{children}</SectionLibraryContext.Provider>
  );
}
