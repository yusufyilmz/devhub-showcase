import type { ComponentProps } from "react";

import { safeLink } from "@shared/utils";

import { cn } from "../../theme/cn";
import { Media } from "../media/Media";

export type VideoPlayerProps = Omit<ComponentProps<"figure">, "children" | "title"> & {
  /** `native` plays a file directly. `embed` loads a YouTube video after the visitor consents. */
  source?: "native" | "embed";
  /** Narrow limits the player to a phone-width column. */
  viewport?: "wide" | "narrow";
  title: string;
  /** Direct link to an mp4, webm, or ogg file, used with `source="native"`. */
  src?: string;
  poster?: string;
  captionsUrl?: string;
  /** Eleven-character YouTube video ID, used with `source="embed"`. */
  youtubeId?: string;
  /** Caption under the player. Omit to hide it. */
  caption?: string;
  loadLabel?: string;
  unloadLabel?: string;
};

const nativeVideo = /\.(mp4|webm|ogg|ogv)(?:[?#]|$)/i;

/** A video with an optional caption. Native files play directly; embeds wait for consent. */
export function VideoPlayer({
  source = "native",
  viewport = "wide",
  title,
  src,
  poster,
  captionsUrl,
  youtubeId,
  caption,
  loadLabel,
  unloadLabel,
  className,
  ...props
}: VideoPlayerProps) {
  const narrow = viewport === "narrow";
  const nativeSource = Boolean(src && safeLink(src) && nativeVideo.test(src));
  const posterSource = poster && safeLink(poster) ? poster : undefined;

  return (
    <figure
      className={cn("grid min-w-0 gap-sm", narrow ? "max-w-[20.5rem]" : "w-full", className)}
      data-slot="video-player"
      data-source={source}
      data-viewport={viewport}
      {...props}
    >
      {source === "embed" || !nativeSource ? (
        youtubeId ? (
          <Media
            className="[[data-slot=media]_&]:rounded-none [[data-slot=media]_&]:border-0 [[data-slot=media]_&]:p-0 [[data-slot=media]_&]:shadow-none"
            loadLabel={loadLabel}
            title={title}
            unloadLabel={unloadLabel}
            youtubeId={youtubeId}
          />
        ) : null
      ) : (
        <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-lg [[data-slot=media]_&]:shadow-none [[data-slot=collection-media]_&]:shadow-none">
          {/* biome-ignore lint/a11y/useMediaCaption: captions are rendered whenever the caller supplies a captions file. */}
          <video
            aria-label={title}
            className="aspect-video w-full bg-muted object-cover"
            controls
            playsInline
            poster={posterSource}
            preload="none"
            src={src}
          >
            {captionsUrl && safeLink(captionsUrl) && (
              <track default kind="captions" label="Captions" src={captionsUrl} />
            )}
          </video>
        </div>
      )}
      {caption && (
        <figcaption className="text-base leading-normal wrap-anywhere text-muted-foreground">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
