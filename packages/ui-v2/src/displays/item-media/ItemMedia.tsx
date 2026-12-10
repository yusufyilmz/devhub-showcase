import type { ComponentProps } from "react";

import { cn } from "cn";

import { safeLink } from "@shared/utils";

import { WorkMedia } from "../work-media/WorkMedia";

export type ItemMediaProps = Omit<ComponentProps<"div">, "title"> & {
  /** Which media treatment to show: a cover image, a video, or a public social post. */
  type?: "image" | "video" | "social";
  title: string;
  imageUrl?: string;
  /** Public Instagram or Pinterest post, or a YouTube watch URL. */
  sourceUrl?: string;
  /** Eleven-character YouTube video ID, used with `type="video"`. */
  youtubeId?: string;
  /** Direct link to an mp4, webm or ogg file. Plays natively instead of a provider embed. */
  videoUrl?: string;
  captionsUrl?: string;
  loadLabel?: string;
  unloadLabel?: string;
};

const nativeVideo = /\.(mp4|webm|ogg)(\?|$)/i;

/** Chooses the media treatment for a collection item. Provider embeds stay behind consent. */
export function ItemMedia({
  type = "image",
  title,
  imageUrl,
  sourceUrl,
  youtubeId,
  videoUrl,
  captionsUrl,
  loadLabel,
  unloadLabel,
  className,
  ...props
}: ItemMediaProps) {
  if (type === "social") {
    return (
      <WorkMedia
        className={className}
        imageUrl={imageUrl}
        sourceUrl={sourceUrl}
        title={title}
        {...props}
      />
    );
  }

  if (type === "video" && videoUrl && safeLink(videoUrl) && nativeVideo.test(videoUrl)) {
    return (
      <div className={cn("grid gap-(--spacing-sm)", className)} data-slot="item-media" {...props}>
        {/* biome-ignore lint/a11y/useMediaCaption: captions are rendered whenever the item supplies a captions file. */}
        <video
          aria-label={title}
          className="aspect-video w-full rounded-2xl border border-border bg-muted object-cover"
          controls
          playsInline
          poster={imageUrl && safeLink(imageUrl) ? imageUrl : undefined}
          preload="none"
        >
          <source src={videoUrl} />
          {captionsUrl && safeLink(captionsUrl) && (
            <track default kind="captions" label="Captions" src={captionsUrl} />
          )}
        </video>
      </div>
    );
  }

  if (type === "video") {
    return (
      <WorkMedia
        className={className}
        loadLabel={loadLabel}
        title={title}
        unloadLabel={unloadLabel}
        youtubeId={youtubeId}
        {...props}
      />
    );
  }

  return <WorkMedia className={className} imageUrl={imageUrl} title={title} {...props} />;
}
