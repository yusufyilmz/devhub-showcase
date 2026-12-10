"use client";

import { type ComponentProps, useState } from "react";

import { cn } from "cn";
import { ArrowUpRight, ImageOff, Link2, Play } from "lucide-react";

import { getSocialWork } from "@shared/types";

import { buttonVariants } from "../../actions/button";
import { StudioButton } from "../../actions/studio-button";

export type WorkMediaProps = Omit<ComponentProps<"div">, "title"> & {
  title: string;
  /** Public Instagram or Pinterest post. Opens in a new tab; no feed is loaded. */
  sourceUrl?: string;
  /** Cover image. Only http(s) and same-origin paths render. */
  imageUrl?: string;
  /** Eleven-character YouTube video ID. The embed loads only after consent. */
  youtubeId?: string;
  loadLabel?: string;
  unloadLabel?: string;
};

const youtubeIdPattern = /^[a-zA-Z0-9_-]{11}$/;
const imageUrlPattern = /^(https?:\/\/|\/(?!\/))/i;

/** Shows a work's cover, video or source link. Third-party media loads only after the visitor asks. */
export function WorkMedia(props: WorkMediaProps) {
  return (
    <MediaContent key={`${props.youtubeId}:${props.imageUrl}:${props.sourceUrl}`} {...props} />
  );
}

function MediaContent({
  title,
  imageUrl,
  youtubeId,
  sourceUrl,
  loadLabel = "Load YouTube video",
  unloadLabel = "Unload video",
  className,
  ...props
}: WorkMediaProps) {
  const [imageFailed, setImageFailed] = useState(false);
  const video = youtubeId && youtubeIdPattern.test(youtubeId) ? youtubeId : null;
  const work = getSocialWork(sourceUrl ?? "");
  const image = Boolean(imageUrl && imageUrlPattern.test(imageUrl));
  const socialWork = work && work.provider !== "youtube" ? work : null;

  return (
    <div className={cn("grid gap-(--spacing-sm)", className)} data-slot="work-media" {...props}>
      {image && !imageFailed && (
        // biome-ignore lint/performance/noImgElement: the visitor's browser loads the caller's URL directly, never the app server.
        <img
          alt={title}
          className="w-full rounded-2xl border border-border object-cover shadow-xs"
          height={600}
          loading="lazy"
          onError={() => setImageFailed(true)}
          referrerPolicy="no-referrer"
          src={imageUrl}
          width={800}
        />
      )}
      {(image ? imageFailed : !video && !socialWork) && (
        <div
          className="flex items-start gap-(--spacing-sm) rounded-2xl border border-border bg-muted p-(--spacing-md)"
          role="status"
        >
          <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-card text-muted-foreground">
            <ImageOff aria-hidden="true" className="size-4" />
          </span>
          <div className="grid gap-1">
            <p className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
              Media unavailable
            </p>
            <p className="text-sm text-muted-foreground">
              {imageFailed ? `Image unavailable: ${title}.` : title}
            </p>
          </div>
        </div>
      )}
      {video && (
        <VideoPanel loadLabel={loadLabel} title={title} unloadLabel={unloadLabel} video={video} />
      )}
      {socialWork && (
        <SourcePanel
          href={`https://www.${socialWork.provider}.com${socialWork.id}`}
          provider={socialWork.provider === "instagram" ? "Instagram" : "Pinterest"}
          title={title}
        />
      )}
    </div>
  );
}

function VideoPanel({
  video,
  title,
  loadLabel,
  unloadLabel,
}: {
  video: string;
  title: string;
  loadLabel: string;
  unloadLabel: string;
}) {
  const [loaded, setLoaded] = useState(false);
  const [ready, setReady] = useState(false);

  return (
    <div className="grid gap-(--spacing-sm) rounded-2xl border border-border bg-card p-(--spacing-md) shadow-sm">
      {loaded ? (
        <>
          <div className="relative aspect-video w-full overflow-hidden rounded-xl border border-border bg-muted">
            <iframe
              allow="encrypted-media; picture-in-picture; fullscreen"
              allowFullScreen
              className="absolute inset-0 size-full border-0"
              loading="lazy"
              onLoad={() => setReady(true)}
              referrerPolicy="strict-origin-when-cross-origin"
              src={`https://www.youtube-nocookie.com/embed/${video}`}
              title={title}
            />
          </div>
          <p className="text-sm text-muted-foreground" role="status">
            {ready
              ? "If playback is unavailable or blocked, open the original video below."
              : "Loading YouTube. If it is blocked or unavailable, open the original below."}
          </p>
          <StudioButton
            onClick={() => {
              setLoaded(false);
              setReady(false);
            }}
            variant="outline"
          >
            {unloadLabel}
          </StudioButton>
        </>
      ) : (
        <>
          <MediaIdentity provider="YouTube" title={title} />
          <p className="text-sm text-muted-foreground">
            Loading this video connects to YouTube. You can open the original instead.
          </p>
          <StudioButton onClick={() => setLoaded(true)} startIcon={<Play />} variant="primary">
            {loadLabel}: {title}
          </StudioButton>
        </>
      )}
      <a
        className={buttonVariants({ variant: "outline" })}
        href={`https://www.youtube.com/watch?v=${video}`}
        rel="noopener noreferrer"
        target="_blank"
      >
        Open original: {title}
        <ArrowUpRight aria-hidden="true" />
      </a>
    </div>
  );
}

function SourcePanel({ href, provider, title }: { href: string; provider: string; title: string }) {
  return (
    <div className="grid gap-(--spacing-sm) rounded-2xl border border-border bg-card p-(--spacing-md) shadow-sm">
      <MediaIdentity provider={provider} title={title} />
      <p className="text-sm text-muted-foreground">
        Selected public work on {provider}. Open the original to view it; no account feed or
        tracking script is loaded here.
      </p>
      <a
        className={buttonVariants({ variant: "outline" })}
        href={href}
        rel="noopener noreferrer"
        target="_blank"
      >
        Open original: {title}
        <ArrowUpRight aria-hidden="true" />
      </a>
    </div>
  );
}

function MediaIdentity({ provider, title }: { provider: string; title: string }) {
  return (
    <div className="flex items-center gap-(--spacing-sm)">
      <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-muted text-muted-foreground">
        <Link2 aria-hidden="true" className="size-4" />
      </span>
      <div className="grid min-w-0 gap-0.5">
        <p className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
          {provider}
        </p>
        <p className="truncate font-medium text-foreground">{title}</p>
      </div>
    </div>
  );
}
