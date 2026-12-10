"use client";

import type { ReactNode } from "react";
import { createContext, useContext } from "react";

/** Uploads a hero photo and resolves with its public URL. The app supplies storage; the editor never calls it directly. */
export type HeroImageUpload = (file: File) => Promise<string>;

export const HeroImageUploadContext = createContext<HeroImageUpload | null>(null);

/** Returns the app's uploader, or null when the editor runs without upload support. */
export function useHeroImageUpload(): HeroImageUpload | null {
  return useContext(HeroImageUploadContext);
}

/** Shared limits for hero photos. The storage bucket enforces the same values on the server. */
export const heroImageLimits = {
  accept: ["image/png", "image/jpeg", "image/webp"],
  maxBytes: 2 * 1024 * 1024,
} as const;

export function isAllowedHeroImage(file: Pick<File, "type" | "size">): boolean {
  return (
    (heroImageLimits.accept as readonly string[]).includes(file.type) &&
    file.size <= heroImageLimits.maxBytes
  );
}

/** Supplies the app's HeroImageUpload to the editors below it. */
export function HeroImageUploadProvider({
  upload,
  children,
}: {
  upload: HeroImageUpload;
  children: ReactNode;
}) {
  return (
    <HeroImageUploadContext.Provider value={upload}>{children}</HeroImageUploadContext.Provider>
  );
}
