import type { ReactElement, ReactNode } from "react";

export type GalleryLightboxItem = {
  id: string;
  title: string;
  description?: string;
  /** Unused by the lightbox; kept for existing gallery callers. */
  thumbnail?: ReactNode;
  content: ReactNode;
  href?: string;
  /** Label for the `href` link. Defaults to "Open full page". */
  actionLabel?: string;
};

export type GalleryLightboxOptions = {
  items: GalleryLightboxItem[];
  index: number | null;
  trigger?: ReactElement;
  onIndexChange: (index: number | null) => void;
};
