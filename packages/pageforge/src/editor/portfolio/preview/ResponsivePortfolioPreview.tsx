"use client";
import { useMemo } from "react";

import { useIsMobile } from "@internal/runtime/browser";
import { getPortfolioThemeVariables, getPreviewAccent } from "@internal/types";
import { ResponsivePortfolioPreview as Preview } from "@mydevstudio/ui/portfolio";

import type { ResponsivePortfolioPreviewProps } from "./types";

export function ResponsivePortfolioPreview({
  appearance,
  ...props
}: ResponsivePortfolioPreviewProps) {
  const isMobile = useIsMobile();
  const theme = useMemo(
    () => ({
      ...appearance,
      variables: {
        ...getPortfolioThemeVariables(appearance?.theme ?? "studio"),
        ...getPreviewAccent(appearance?.accent ?? "cyan"),
      },
    }),
    [appearance],
  );
  return <Preview {...props} appearance={theme} isMobile={isMobile} />;
}
