"use client";

import type { ComponentProps } from "react";

import type {
  AssistantActions,
  CvLibrary,
  PortfolioActions,
  SectionLibrary,
} from "@internal/runtime/studio";
import {
  AssistantActionsProvider,
  CvLibraryProvider,
  HeroImageUploadProvider,
  PortfolioActionsProvider,
  SectionLibraryProvider,
  uploadHeroImage,
} from "@internal/runtime/studio";

import { PreviewContent } from "./PreviewContent";
import { ProfileEditor } from "./ProfileEditor";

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
            <HeroImageUploadProvider upload={uploadHeroImage}>
              <ProfileEditor {...props} preview={PreviewContent} />
            </HeroImageUploadProvider>
          </SectionLibraryProvider>
        </CvLibraryProvider>
      </AssistantActionsProvider>
    </PortfolioActionsProvider>
  );
}
