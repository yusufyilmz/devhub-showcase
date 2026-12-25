"use client";

import { useCallback, useEffect, useRef, useState } from "react";

import { Button as LibraryButton } from "../../actions/button";
import { cn } from "../../styles/cn";
import { heroSurfaceStyles } from "./styles";
import type { HeroSurfaceOptions } from "./types";

const defaultLabels = { pause: "Pause background video", play: "Play background video" };
const safeLocalPath = /^\/(?![/\\])[^\\\s]*$/;

function mediaUrl(value: string | undefined, local: boolean) {
  if (!value) return undefined;
  if (local && safeLocalPath.test(value)) return value;
  if (!/^https?:\/\//i.test(value) || value.includes("\\")) return undefined;
  try {
    const url = new URL(value);
    return url.username || url.password ? undefined : url.href;
  } catch {
    return undefined;
  }
}

/** Place hero content over an image, GIF or video with an overlay and a play or pause control. */
export function HeroSurface({
  media,
  children,
  labels = defaultLabels,
  variant,
  autoPlay = true,
}: HeroSurfaceOptions) {
  const cinematic = variant === "cinematic";
  const src = mediaUrl(media?.url, cinematic);
  const position = media?.position ?? "center";
  const poster = mediaUrl(media?.poster, cinematic);
  const still = media?.kind === "image" ? src : poster;
  const showStill = still && (media?.kind === "image" || !cinematic || isStillPoster(still, src));
  if (!cinematic && (!media || !src))
    return <div className={heroSurfaceStyles.element1}>{children}</div>;

  return (
    <div
      className={cn(heroSurfaceStyles.element2, cinematic && "@container")}
      data-overlay={media?.overlay ?? "soft"}
    >
      {showStill && <HeroStill key={still} position={position} src={still} />}
      <div aria-hidden="true" className={heroSurfaceStyles.element6} />
      <div className={cn(heroSurfaceStyles.element7, cinematic && heroSurfaceStyles.cinematicCopy)}>
        {children}
      </div>
      {src && (media?.kind === "video" || media?.kind === "gif") && (
        <HeroPlayback
          autoPlay={autoPlay}
          cinematic={cinematic}
          key={`${media.kind}:${src}`}
          kind={media.kind}
          labels={labels}
          position={position}
          src={src}
        />
      )}
    </div>
  );
}

function isStillPoster(poster: string, motion: string | undefined) {
  return poster !== motion && !/\.(gif|apng)(?:[?#]|$)/i.test(poster);
}

function HeroStill({ position, src }: { position: string; src: string }) {
  const [failed, setFailed] = useState(false);
  return failed ? null : (
    // biome-ignore lint/performance/noImgElement: User-supplied media is loaded directly by the browser.
    <img
      alt=""
      className={heroSurfaceStyles.element3}
      onError={() => setFailed(true)}
      referrerPolicy="no-referrer"
      src={src}
      style={{ objectPosition: position }}
    />
  );
}

function HeroPlayback({
  autoPlay,
  cinematic,
  kind,
  labels,
  position,
  src,
}: {
  autoPlay: boolean;
  cinematic: boolean;
  kind: "video" | "gif";
  labels: NonNullable<HeroSurfaceOptions["labels"]>;
  position: string;
  src: string;
}) {
  const video = useRef<HTMLVideoElement>(null);
  const manuallyPaused = useRef(false);
  const [playback, setPlayback] = useState<"paused" | "starting" | "playing" | "failed">("paused");
  const active = playback === "starting" || playback === "playing";

  const pause = useCallback(() => {
    video.current?.pause();
    setPlayback((state) => (state === "failed" ? state : "paused"));
  }, []);

  const play = useCallback(() => {
    setPlayback((state) => (state === "failed" ? state : "starting"));
    const node = video.current;
    node?.play().catch(() => {
      if (node.paused) pause();
    });
  }, [pause]);

  useEffect(() => {
    if (!autoPlay || typeof window.matchMedia !== "function") return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const node = video.current;
    const applyPreference = () => {
      if (motion.matches || (cinematic && manuallyPaused.current)) pause();
      else play();
    };
    applyPreference();
    motion.addEventListener("change", applyPreference);
    return () => {
      motion.removeEventListener("change", applyPreference);
      node?.pause();
    };
  }, [autoPlay, cinematic, pause, play]);

  const onPlaying = () => setPlayback((state) => (state === "starting" ? "playing" : state));
  const onError = () => setPlayback("failed");
  const className = cn(heroSurfaceStyles.motionMedia, playback !== "playing" && "opacity-0");

  if (playback === "failed") return null;
  return (
    <>
      {kind === "video" ? (
        <video
          aria-hidden="true"
          className={className}
          loop
          muted
          onError={onError}
          onPause={() => setPlayback((state) => (state === "failed" ? state : "paused"))}
          onPlaying={onPlaying}
          onWaiting={() => setPlayback((state) => (state === "playing" ? "starting" : state))}
          playsInline
          preload="none"
          ref={video}
          src={src}
          style={{ objectPosition: position }}
          tabIndex={-1}
        />
      ) : (
        active && (
          // biome-ignore lint/performance/noImgElement: The browser loads the original GIF directly.
          <img
            alt=""
            className={className}
            onError={onError}
            onLoad={onPlaying}
            referrerPolicy="no-referrer"
            src={src}
            style={{ objectPosition: position }}
          />
        )
      )}
      <LibraryButton
        className={cinematic ? heroSurfaceStyles.cinematicToggle : heroSurfaceStyles.element8}
        onClick={() => {
          manuallyPaused.current = active;
          if (active) pause();
          else play();
        }}
        size={cinematic ? "lg" : undefined}
        type="button"
        variant={cinematic ? "secondary" : "outline"}
      >
        {active ? labels.pause : labels.play}
      </LibraryButton>
    </>
  );
}
