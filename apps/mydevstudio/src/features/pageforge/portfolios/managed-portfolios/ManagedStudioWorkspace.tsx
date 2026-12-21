"use client";

import type { ComponentProps } from "react";

import type { PortfolioActions } from "@internal/runtime/studio";
import { PortfolioActionsProvider } from "@internal/runtime/studio";

import { PreviewContent } from "../editor/PreviewContent";
import { ManagedWorkspace } from "./ManagedWorkspace";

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
