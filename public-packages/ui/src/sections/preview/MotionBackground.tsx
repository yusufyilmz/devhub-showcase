"use client";

import { useEffect, useRef, useState } from "react";

import { Pause, Play } from "lucide-react";

import { Button } from "../../actions/button";
import { useMotionPreference } from "../../motion/useMotionPreference";
import { cn } from "../../styles/cn";

const imageClass = "absolute inset-0 size-full";
type Status = "idle" | "loading" | "playing" | "paused" | "failed";

type Props = {
  kind: "video" | "gif";
  src: string;
  still: string;
  poster?: string;
  crop?: "cover" | "contain";
  position?: "center" | "top" | "bottom" | "left" | "right";
  /** Page and row hosts provide a relative, isolated container for the media. */
  overlay?: "soft" | "strong";
  labels: { playBackgroundMotion: string; pauseBackgroundMotion: string };
};

// Keep the control outside Section's non-interactive, aria-hidden background slot.
// No motion source exists until the visitor activates it.
export function MotionBackground(props: Props) {
  // A different asset needs a fresh activation, even while the old one is playing.
  return (
    <Playback {...props} key={JSON.stringify([props.kind, props.src, props.poster, props.still])} />
  );
}

function Playback({
  kind,
  src,
  still,
  labels: copy,
  poster,
  crop = "cover",
  position = "center",
  overlay,
}: Props) {
  const framing = { objectFit: crop, objectPosition: position };
  const [status, setStatus] = useState<Status>("idle");
  const [image, setImage] = useState<string | undefined>(poster || still);
  const player = useRef<HTMLVideoElement>(null);
  const { decorative } = useMotionPreference();
  const active = decorative && (status === "loading" || status === "playing");

  useEffect(() => {
    // Re-enabling motion must never restart an earlier visitor's playback.
    if (!decorative) {
      setStatus("idle");
      return;
    }
    if (!active) return;
    const video = player.current;
    function pause() {
      setStatus("paused");
    }
    document.addEventListener("visibilitychange", pause);
    let cancelled = false;
    video?.play().catch(() => {
      if (!cancelled) pause();
    });
    return () => {
      cancelled = true;
      document.removeEventListener("visibilitychange", pause);
      video?.pause();
    };
  }, [active, decorative]);

  function ready() {
    setStatus((state) => (state === "loading" ? "playing" : state));
  }
  return (
    <>
      <div
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute inset-0 -z-1 overflow-hidden",
          !overlay &&
            "[mask-image:linear-gradient(to_bottom,rgb(0_0_0/55%),rgb(0_0_0/5%),rgb(0_0_0/50%))]",
        )}
        data-overlay={overlay}
        data-slot="motion-background"
      >
        {image && (
          // biome-ignore lint/performance/noImgElement: This is a private or public site rendition resolved by the host.
          <img
            alt=""
            className={imageClass}
            data-slot="motion-poster"
            onError={() => setImage(image === still ? undefined : still)}
            src={image}
            style={framing}
          />
        )}
        {decorative && kind === "video" && status !== "idle" && status !== "failed" && (
          <video
            className={imageClass}
            hidden={status !== "playing"}
            loop
            muted
            onError={() => setStatus("failed")}
            onPause={() => setStatus((state) => (state === "playing" ? "paused" : state))}
            onPlaying={ready}
            playsInline
            ref={player}
            src={src}
            style={framing}
          />
        )}
        {kind === "gif" && active && (
          // biome-ignore lint/performance/noImgElement: Remove the animated image on pause to stop decoding and restore the poster.
          <img
            alt=""
            className={imageClass}
            onError={() => setStatus("failed")}
            onLoad={ready}
            src={src}
            style={framing}
          />
        )}
        {overlay && (
          <div
            className={cn(
              "absolute inset-0",
              overlay === "strong" ? "bg-background/90" : "bg-background/80",
            )}
          />
        )}
      </div>
      {decorative && status !== "failed" && (
        <Button
          className={cn(
            "max-w-full self-center whitespace-normal",
            overlay &&
              "col-span-full m-sm h-auto min-h-11 max-w-[calc(100%-2*var(--spacing-sm))] justify-self-start bg-background py-sm text-foreground wrap-anywhere shadow-sm",
          )}
          onClick={() => setStatus(active ? "paused" : "loading")}
          type="button"
          variant="outline"
        >
          {active ? <Pause aria-hidden /> : <Play aria-hidden />}
          {active ? copy.pauseBackgroundMotion : copy.playBackgroundMotion}
        </Button>
      )}
    </>
  );
}
