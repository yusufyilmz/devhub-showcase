"use client";

import type { ComponentProps } from "react";

import { ProfileEditor } from "@shared/assistant/studio-workspace";
import {
  type AssistantActions,
  AssistantActionsProvider,
  type CvLibrary,
  CvLibraryProvider,
  type PortfolioActions,
  PortfolioActionsProvider,
  type SectionLibrary,
  SectionLibraryProvider,
} from "@shared/ui/providers";

import { PreviewContent } from "./PreviewContent";

export function StudioProfileEditor({
  assistantActions,
  cvLibrary,
  portfolioActions,
  sectionLibrary,
  ...props
}: Omit<ComponentProps<typeof ProfileEditor>, "preview"> & {
  assistantActions: AssistantActions;
  cvLibrary: CvLibrary;
  portfolioActions: PortfolioActions;
  sectionLibrary: SectionLibrary;
}) {
  return (
    <PortfolioActionsProvider actions={portfolioActions}>
      <AssistantActionsProvider actions={assistantActions}>
        <CvLibraryProvider library={cvLibrary}>
          <SectionLibraryProvider library={sectionLibrary}>
            <ProfileEditor {...props} preview={PreviewContent} />
          </SectionLibraryProvider>
        </CvLibraryProvider>
      </AssistantActionsProvider>
    </PortfolioActionsProvider>
  );
}
