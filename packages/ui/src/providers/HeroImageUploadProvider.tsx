"use client";

import type { ReactNode } from "react";

import { type HeroImageUpload, HeroImageUploadContext } from "@shared/runtime/studio";

export function HeroImageUploadProvider({
  children,
  upload,
}: {
  children: ReactNode;
  upload: HeroImageUpload;
}) {
  return (
    <HeroImageUploadContext.Provider value={upload}>{children}</HeroImageUploadContext.Provider>
  );
}
