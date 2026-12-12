import { cn } from "cn";

import { getPortfolioCopy, type SectionOptions } from "@shared/types";
import { safeLink } from "@shared/utils";

import { StudioButton } from "../../../../actions/studio-button";
import { WorkMedia } from "../../../../display";
import { ItemCollections } from "../../../../display/collection-view/ItemCollections";
import { isSectionImage } from "../../../../display/media/iis-section-image";
import type { SectionProps } from "../../../types";
import { HeroBlock } from "./HeroBlock";

export function HeroSection({ section, language, preview }: SectionProps) {
  if (!section.visible) return null;
  const { actionUrl, alignment, background, description, layout, mediaUrl } = section.options ?? {};
  const cinematic = layout === "hero-cinematic";
  const centered = cinematic || layout === "hero-centered";
  const visual =
    !cinematic && isSectionImage(mediaUrl) ? (
      <WorkMedia imageUrl={mediaUrl} title={section.title} />
    ) : undefined;
  const copy = getPortfolioCopy(language);
  return (
    <HeroBlock
      actions={heroAction(actionUrl, copy.exploreWork)}
      background={cinematic ? heroBackground(background, preview, copy) : undefined}
      className={cn(
        "section-hero-block",
        !cinematic && "py-lg sm:py-xl",
        !centered && ALIGNMENT_CLASS_NAME,
      )}
      data-alignment={centered ? "center" : (alignment ?? "left")}
      data-section-layout={layout}
      data-section-type="hero"
      description={description}
      headingId={`${section.id}-heading`}
      id={section.id}
      layout={centered || layout === "hero-cover" ? layout : undefined}
      title={section.title}
      visual={
        layout === "hero-centered" && visual ? (
          <div className="hero-centered-preview">
            <span aria-hidden="true" className="hero-centered-preview-indicators">
              <span />
              <span />
              <span />
            </span>
            {visual}
          </div>
        ) : (
          visual
        )
      }
    >
      {section.items.length > 0 && (
        <div className="min-w-0 md:col-span-full">
          <ItemCollections language={language} section={section} />
        </div>
      )}
    </HeroBlock>
  );
}

const ALIGNMENT_CLASS_NAME =
  "[&[data-alignment='center']_>_div:first-child]:[justify-items:center] [&[data-alignment='right']_>_div:first-child]:[justify-items:end]";

function heroAction(actionUrl: string | undefined, label: string) {
  if (!actionUrl || !safeLink(actionUrl)) return undefined;
  return (
    <StudioButton href={actionUrl} variant="default">
      {label} ↗
    </StudioButton>
  );
}

function heroBackground(
  background: SectionOptions["background"],
  preview: SectionProps["preview"],
  copy: ReturnType<typeof getPortfolioCopy>,
) {
  return {
    autoPlay: !preview,
    labels: { pause: copy.pauseBackgroundMotion, play: copy.playBackgroundMotion },
    media: background && {
      ...background,
      overlay: background.overlay ?? "soft",
      position: background.position ?? "center",
    },
  };
}
