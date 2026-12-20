"use client";

import { useEffect, useRef, useState } from "react";

import { Pause, Play } from "lucide-react";

import { getPortfolioCopy } from "@internal/types";
import { Button } from "@mydevstudio/ui/button";
import { useMotionPreference } from "@mydevstudio/ui/motion-preference";

const still = "/artwork/motion/tides.png";
const imageClass = "absolute inset-0 size-full object-cover";
type Status = "idle" | "loading" | "playing" | "paused" | "failed";

type Props = { kind: "video" | "gif"; language?: string; poster?: string };

// Keep the control outside Section's non-interactive, aria-hidden background slot.
// No motion source exists until the visitor activates it.
export function MotionBackground({ kind, language, poster }: Props) {
  const locale = language?.split("-")[0];
  const copy = getPortfolioCopy(locale === "tr" || locale === "es" ? locale : "en");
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
            src="/artwork/motion/tides.webm"
          />
        )}
        {kind === "gif" && active && (
          // biome-ignore lint/performance/noImgElement: Remove the animated image on pause to stop decoding and restore the poster.
          <img
            alt=""
            className={imageClass}
            onError={() => setStatus("failed")}
            onLoad={ready}
            src="/artwork/motion/tides.gif"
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
