"use client";

import type { ComponentProps } from "react";

import type { AssistantActions } from "@internal/assistant/studio/ui";
import { AssistantActionsProvider } from "@internal/assistant/studio/ui";
import type { SectionLibrary } from "@internal/pageforge/portfolio/host";
import {
  HeroImageUploadProvider,
  SectionLibraryProvider,
} from "@internal/pageforge/portfolio/host";
import type { CvLibrary, PortfolioActions } from "@internal/runtime/studio";
import { CvLibraryProvider, PortfolioActionsProvider } from "@internal/runtime/studio";

import { PreviewContent } from "./PreviewContent";
import { ProfileEditor } from "./ProfileEditor";
import { uploadHeroImage } from "./upload-hero-image";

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
