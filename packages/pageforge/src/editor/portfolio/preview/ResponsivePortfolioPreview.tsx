"use client";

import { useIsMobile } from "@internal/runtime/browser";
import { ResponsivePortfolioPreview as Preview } from "@mystudio/ui/portfolio-preview";

import type { ResponsivePortfolioPreviewProps } from "./types";

export function ResponsivePortfolioPreview(props: ResponsivePortfolioPreviewProps) {
  const isMobile = useIsMobile();
  return <Preview {...props} isMobile={isMobile} />;
}
