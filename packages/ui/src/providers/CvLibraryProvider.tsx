"use client";

import type { ReactNode } from "react";

import { type CvLibrary, CvLibraryContext } from "@shared/runtime/studio";

export function CvLibraryProvider({
  children,
  library,
}: {
  children: ReactNode;
  library: CvLibrary;
}) {
  return <CvLibraryContext.Provider value={library}>{children}</CvLibraryContext.Provider>;
}
