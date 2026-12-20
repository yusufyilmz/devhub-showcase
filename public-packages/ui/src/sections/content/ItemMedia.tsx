"use client";

import { useContext } from "react";

import { Media } from "../../displays/media";
import { getSocialWork } from "../../displays/media/social-work";
import { getPortfolioCopy } from "../../portfolio/languages";
import { safeLink as isWebLink } from "../../utils/safe-link";
import { presenterStyles } from "../styles";
import type { ItemMediaOptions } from "../types";
import { PreviewEmbed } from "./PreviewEmbed";
import { PassiveSectionPreview } from "./passive-section-preview";

export function ItemMedia({ item, video, language }: ItemMediaOptions) {
  const text = getPortfolioCopy(language);
  const passive = useContext(PassiveSectionPreview);
  const work = getSocialWork(item.url);
  if (!item.imageUrl && !work && !video) return null;
  return !passive && video && isWebLink(item.url) && /\.(mp4|webm|ogg)(\?|$)/i.test(item.url) ? (
    <video
      className={presenterStyles.video}
      controls
      playsInline
      poster={item.imageUrl && isWebLink(item.imageUrl) ? item.imageUrl : undefined}
      preload="none"
    >
      <source src={item.url} />
      <track
        default
        kind="captions"
        label="Captions"
        src={item.captionsUrl && isWebLink(item.captionsUrl) ? item.captionsUrl : undefined}
      />
    </video>
  ) : (
    <PreviewEmbed>
      <Media
        className="work-media rounded-none border-0 p-0 shadow-none"
        imageUrl={item.imageUrl}
        loadLabel={text.loadVideo}
        sourceUrl={work ? item.url : undefined}
        title={item.title}
        unloadLabel={text.unloadVideo}
        youtubeId={video && work?.provider === "youtube" ? work.id : undefined}
      />
    </PreviewEmbed>
  );
}
