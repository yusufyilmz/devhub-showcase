import type { ComponentProps } from "react";

import { cn } from "@shared/theme/cn";

import { Media } from "../media/Media";
import { isNativeVideo } from "../media/sources";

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
  const nativeSource = isNativeVideo(src);

  return (
    <Media
      caption={caption}
      className={cn(
        "grid min-w-0 gap-sm rounded-none border-0 bg-transparent p-0 shadow-none [&>figcaption]:px-0 [&>figcaption]:leading-normal",
        narrow ? "max-w-[20.5rem]" : "w-full",
        className,
      )}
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
        <Media
          captionsUrl={captionsUrl}
          className="gap-0 overflow-hidden rounded-2xl border-border p-0 [[data-slot=media]_&]:shadow-none [&>video]:rounded-none [&>video]:object-cover [&>video]:ring-0"
          imageUrl={poster}
          title={title}
          videoUrl={src}
        />
      )}
    </Media>
  );
}
