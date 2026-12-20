import "./about-hero-section.css";

import { cn } from "cn";

import { SectionHeading } from "@mydevstudio/ui/section-heading";

import { HeroSurface } from "../../chrome/hero/hero-surface";
import { ItemCollections } from "../content/ItemCollections";
import { isSectionImage } from "../content/section-image";
import { SectionFrame, sectionFrameProseClassName } from "../frame/section-frame";
import type { SectionProps } from "../types";

export function AboutHeroSection(props: SectionProps) {
  const { section } = props;
  if (!section.visible) return null;
  const alignment = section.options?.alignment ?? "left";
  const headingId = `${section.id}-heading`;
  const heading = (
    <SectionHeading
      description={section.options?.description}
      id={headingId}
      level={2}
      title={section.title}
    />
  );
  const content = (
    <div className={sectionFrameProseClassName}>
      <ItemCollections {...props} />
    </div>
  );
  const mediaUrl = section.options?.mediaUrl;
  if (section.options?.layout === "about-hero-split") {
    const artwork = isSectionImage(mediaUrl) ? mediaUrl : undefined;
    return (
      <SectionFrame
        className="about-hero-split-section scroll-mt-24"
        context="composed"
        id={section.id}
        labelledBy={headingId}
        layout="about-hero-split"
        sectionType="about-hero"
      >
        <div className="about-hero-split-grid" data-has-artwork={artwork ? "true" : undefined}>
          <div className="about-hero-split-copy" data-alignment={alignment}>
            {heading}
            {section.items.length > 0 && content}
          </div>
          {artwork && (
            // biome-ignore lint/performance/noImgElement: Load author-supplied artwork directly in the browser.
            <img
              alt=""
              className="about-hero-split-artwork"
              height={800}
              referrerPolicy="no-referrer"
              src={artwork}
              width={1200}
            />
          )}
        </div>
      </SectionFrame>
    );
  }
  const frame = (
    <SectionFrame
      className={cn(
        "scroll-mt-24",
        alignment === "center" && "text-center",
        alignment === "right" && "text-end",
      )}
      context="composed"
      heading={heading}
      id={section.id}
      sectionType="about-hero"
      width="contained"
    >
      {content}
    </SectionFrame>
  );
  if (mediaUrl) {
    return (
      <HeroSurface
        media={{
          kind: "image",
          overlay: "strong",
          position: "center",
          url: mediaUrl,
        }}
      >
        {frame}
      </HeroSurface>
    );
  }
  return frame;
}
