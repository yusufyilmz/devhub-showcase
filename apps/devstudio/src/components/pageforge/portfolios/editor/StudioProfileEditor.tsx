"use client";

import type { ComponentProps } from "react";

import type { AssistantActions } from "@internal/assistant/studio/ui";
import { AssistantActionsProvider } from "@internal/assistant/studio/ui";
import type { SectionLibrary } from "@internal/pageforge/portfolio/host";
import {
  HeroImageUploadProvider,
  SectionLibraryProvider,
} from "@internal/pageforge/portfolio/host";

import { uploadHeroImage } from "@/lib/pageforge/portfolios/editor/upload-hero-image";
import { PortfolioActionsProvider } from "@/providers/portfolios/PortfolioActionsProvider";
import type { PortfolioActions } from "@/providers/portfolios/portfolio-actions-context";

import { PreviewContent } from "./PreviewContent";
import { ProfileEditor } from "./ProfileEditor";

export function StudioProfileEditor({
  assistantActions,
  portfolioActions,
  sectionLibrary,
  ...props
}: Omit<ComponentProps<typeof ProfileEditor>, "preview"> & {
  assistantActions: AssistantActions;
  portfolioActions: PortfolioActions;
  sectionLibrary: SectionLibrary;
}) {
  return (
    <PortfolioActionsProvider actions={portfolioActions}>
      <AssistantActionsProvider actions={assistantActions}>
        <SectionLibraryProvider library={sectionLibrary}>
          <HeroImageUploadProvider upload={uploadHeroImage}>
            <ProfileEditor {...props} preview={PreviewContent} />
          </HeroImageUploadProvider>
        </SectionLibraryProvider>
      </AssistantActionsProvider>
    </PortfolioActionsProvider>
  );
}
