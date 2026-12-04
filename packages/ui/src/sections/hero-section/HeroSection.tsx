import "../section/sections.css";

import { cn } from "cn";

import { getPortfolioCopy } from "@shared/config";
import { safeLink } from "@shared/utils";

import { StudioButton } from "../../buttons/studio-button";
import { WorkMedia } from "../../display";
import { CollectionView } from "../collection-view/CollectionView";
import { isSectionImage } from "../item-media/section-image";
import type { SectionProps } from "../types";
import { HeroBlock } from "./HeroBlock";

export function HeroSection({ section, language }: SectionProps) {
  if (!section.visible) return null;
  const { actionUrl, alignment, description, layout, mediaUrl } = section.options ?? {};
  return (
    <HeroBlock
      actions={
        actionUrl && safeLink(actionUrl) ? (
          <StudioButton href={actionUrl} variant="default">
            {getPortfolioCopy(language).exploreWork} ↗
          </StudioButton>
        ) : undefined
      }
      className={cn(
        "section-hero-block py-lg sm:py-xl",
        layout !== "hero-centered" &&
          "[&[data-alignment='center']_>_div:first-child]:[justify-items:center] [&[data-alignment='right']_>_div:first-child]:[justify-items:end]",
      )}
      data-alignment={layout === "hero-centered" ? "center" : (alignment ?? "left")}
      data-section-layout={layout}
      data-section-type="hero"
      description={description}
      headingId={`${section.id}-heading`}
      id={section.id}
      layout={layout === "hero-centered" || layout === "hero-cover" ? layout : undefined}
      title={section.title}
      visual={
        isSectionImage(mediaUrl) ? (
          <WorkMedia imageUrl={mediaUrl} title={section.title} />
        ) : undefined
      }
    >
      {section.items.length > 0 && (
        <div className="min-w-0 md:col-span-full">
          <CollectionView language={language} section={section} type="hero" />
        </div>
      )}
    </HeroBlock>
  );
}
