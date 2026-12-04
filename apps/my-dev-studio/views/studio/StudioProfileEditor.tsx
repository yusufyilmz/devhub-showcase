"use client";

import type { ComponentProps } from "react";

import { ProfileEditor } from "@shared/assistant/studio-workspace";
import {
  type CvLibrary,
  CvLibraryProvider,
  type PortfolioActions,
  PortfolioActionsProvider,
  type SectionLibrary,
  SectionLibraryProvider,
} from "@shared/ui/providers";

import { PreviewContent } from "./PreviewContent";

export function StudioProfileEditor({
  cvLibrary,
  portfolioActions,
  sectionLibrary,
  ...props
}: Omit<ComponentProps<typeof ProfileEditor>, "preview"> & {
  cvLibrary: CvLibrary;
  portfolioActions: PortfolioActions;
  sectionLibrary: SectionLibrary;
}) {
  return (
    <PortfolioActionsProvider actions={portfolioActions}>
      <CvLibraryProvider library={cvLibrary}>
        <SectionLibraryProvider library={sectionLibrary}>
          <ProfileEditor {...props} preview={PreviewContent} />
        </SectionLibraryProvider>
      </CvLibraryProvider>
    </PortfolioActionsProvider>
  );
}
