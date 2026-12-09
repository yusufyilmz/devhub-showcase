"use client";

import { useContext, useRef, useState } from "react";

import { Play } from "lucide-react";

import { Button } from "../../actions/button";
import { PassiveSectionPreview } from "../../providers/passive-section-preview";
import { isNativeVideoSource, isSectionImage } from "./section-image";

export type NativeCoverVideoOptions = {
  src: string;
  poster?: { src: string; alt: string };
  captions?: { src: string; language: string; label: string };
};

export function NativeCoverVideo({
  captions: suppliedCaptions,
  className,
  playLabel = "Play video",
  poster: suppliedPoster,
  src,
  title,
}: NativeCoverVideoOptions & { className: string; playLabel?: string; title: string }) {
  const passive = useContext(PassiveSectionPreview);
  const video = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);
  const poster = suppliedPoster && isSectionImage(suppliedPoster.src) ? suppliedPoster : undefined;
  const captions =
    suppliedCaptions && isSectionImage(suppliedCaptions.src) ? suppliedCaptions : undefined;

  if (passive || !isNativeVideoSource(src)) {
    return (
      poster && (
        <div className={className} data-cover="image">
          {/* biome-ignore lint/performance/noImgElement: This shared UI component renders consumer-provided assets without a Next.js dependency. */}
          <img
            alt={poster.alt}
            className="block size-full object-cover"
            referrerPolicy="no-referrer"
            src={poster.src}
          />
        </div>
      )
    );
  }

  return (
    <div className={className} data-cover="video">
      {/* biome-ignore lint/a11y/useMediaCaption: Captions are emitted whenever supplied by the consumer. */}
      <video
        aria-label={title}
        className="block size-full object-cover"
        controls
        onPlay={() => setStarted(true)}
        playsInline
        poster={poster?.src}
        preload="none"
        ref={video}
        src={src}
      >
        {captions && (
          <track
            default
            kind="captions"
            label={captions.label}
            src={captions.src}
            srcLang={captions.language}
          />
        )}
      </video>
      {!started && (
        <Button
          aria-label={playLabel}
          className="absolute top-1/2 left-1/2 size-12 -translate-x-1/2 -translate-y-1/2 rounded-full"
          onClick={() => {
            const element = video.current;
            if (element)
              element.play().then(
                () => element.focus(),
                () => element.focus(),
              );
          }}
          size="icon"
          type="button"
        >
          <Play aria-hidden="true" />
        </Button>
      )}
    </div>
  );
}
