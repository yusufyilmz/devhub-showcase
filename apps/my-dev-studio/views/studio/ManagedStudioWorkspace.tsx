"use client";

import type { ComponentProps } from "react";

import { ManagedWorkspace } from "@shared/assistant/management-ui";
import type { PortfolioActions } from "@shared/runtime/studio";
import { PortfolioActionsProvider } from "@shared/ui/providers";

import { PreviewContent } from "./PreviewContent";

export function ManagedStudioWorkspace({
  portfolioActions,
  ...props
}: Omit<ComponentProps<typeof ManagedWorkspace>, "preview"> & {
  portfolioActions: PortfolioActions;
}) {
  return (
    <PortfolioActionsProvider actions={portfolioActions}>
      <ManagedWorkspace {...props} preview={PreviewContent} />
    </PortfolioActionsProvider>
  );
}
