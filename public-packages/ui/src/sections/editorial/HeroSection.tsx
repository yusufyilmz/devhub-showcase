import { Button } from "../../actions/button";
import { HeroBlock } from "../../blocks/hero-block";
import { Media } from "../../displays/media";
import { getPortfolioCopy } from "../../portfolio/languages";
import { safeLink as isWebLink } from "../../utils/safe-link";
import { SectionItems } from "../content/SectionItems";
import { isSectionImage } from "../content/section-image";
import type { SectionOptions, SectionProps } from "../types";

export function HeroSection({ section, language, preview }: SectionProps) {
  if (!section.visible) return null;
  const { actionUrl, alignment, background, description, layout, mediaUrl } = section.options ?? {};
  const cinematic = layout === "hero-cinematic";
  const visual =
    !cinematic && isSectionImage(mediaUrl) ? (
      <Media imageUrl={mediaUrl} title={section.title} />
    ) : undefined;
  const copy = getPortfolioCopy(language);
  return (
    <HeroBlock
      actions={heroAction(actionUrl, copy.exploreWork)}
      alignment={alignment}
      background={cinematic ? heroBackground(background, preview, copy) : undefined}
      className={cinematic ? undefined : "py-lg sm:py-xl"}
      data-section-type="hero"
      description={description}
      headingId={`${section.id}-heading`}
      id={section.id}
      layout={heroLayout(layout)}
      title={section.title}
      visual={visual}
    >
      {section.items.length > 0 && (
        <div className="min-w-0 md:col-span-full">
          <SectionItems language={language} section={section} />
        </div>
      )}
    </HeroBlock>
  );
}

function heroLayout(layout: SectionOptions["layout"]) {
  return layout === "hero-centered" || layout === "hero-cover" || layout === "hero-cinematic"
    ? layout
    : undefined;
}

function heroAction(actionUrl: string | undefined, label: string) {
  if (!actionUrl || !isWebLink(actionUrl)) return undefined;
  return (
    <Button href={actionUrl} variant="default">
      {label} ↗
    </Button>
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
