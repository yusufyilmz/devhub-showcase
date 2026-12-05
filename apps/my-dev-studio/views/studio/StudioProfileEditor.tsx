"use client";

import type { ComponentProps } from "react";

import { ProfileEditor } from "@shared/assistant/studio-workspace";
import type {
  AssistantActions,
  CvLibrary,
  PortfolioActions,
  SectionLibrary,
} from "@shared/runtime/studio";
import {
  AssistantActionsProvider,
  CvLibraryProvider,
  HeroImageUploadProvider,
  PortfolioActionsProvider,
  SectionLibraryProvider,
} from "@shared/ui/providers";

import { uploadHeroImage } from "@/services/hero-image/upload-hero-image";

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
            <HeroImageUploadProvider upload={uploadHeroImage}>
              <ProfileEditor {...props} preview={PreviewContent} />
            </HeroImageUploadProvider>
          </SectionLibraryProvider>
        </CvLibraryProvider>
      </AssistantActionsProvider>
    </PortfolioActionsProvider>
  );
}
