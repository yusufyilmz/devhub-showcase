"use client";

import { useEffect, useRef, useState } from "react";

import { Pause, Play } from "lucide-react";

import { Button } from "../../actions/button";
import { useMotionPreference } from "../../motion/useMotionPreference";

const imageClass = "absolute inset-0 size-full object-cover";
type Status = "idle" | "loading" | "playing" | "paused" | "failed";

type Props = {
  kind: "video" | "gif";
  src: string;
  still: string;
  poster?: string;
  labels: { playBackgroundMotion: string; pauseBackgroundMotion: string };
};

// Keep the control outside Section's non-interactive, aria-hidden background slot.
// No motion source exists until the visitor activates it.
export function MotionBackground({ kind, src, still, labels: copy, poster }: Props) {
  const [status, setStatus] = useState<Status>("idle");
  const [fallback, setFallback] = useState(false);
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
        className="pointer-events-none absolute inset-0 -z-1 overflow-hidden [mask-image:linear-gradient(to_bottom,rgb(0_0_0/55%),rgb(0_0_0/5%),rgb(0_0_0/50%))]"
        data-slot="motion-background"
      >
        {/* biome-ignore lint/performance/noImgElement: This is a private or public site rendition resolved by the host. */}
        <img
          alt=""
          className={imageClass}
          data-slot="motion-poster"
          onError={() => setFallback(true)}
          src={!fallback && poster ? poster : still}
        />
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
          />
        )}
      </div>
      {decorative && status !== "failed" && (
        <Button
          className="max-w-full self-center whitespace-normal"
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
