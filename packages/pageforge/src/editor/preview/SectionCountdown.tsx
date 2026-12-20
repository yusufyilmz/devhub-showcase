"use client";

import { useEffect, useMemo, useState } from "react";

import { getMessages } from "@internal/config/i18n";
import type { PageForgeSectionNode } from "@internal/types/page";
import { Button } from "@mydevstudio/ui/button";
import { useMotionPreference } from "@mydevstudio/ui/motion-preference";

type Settings = NonNullable<Extract<PageForgeSectionNode, { kind: "text" }>["countdown"]>;

// Keep the initial render independent of the client clock. Recompute from the
// target on each tick so a background tab never drifts behind the event.
function useRemaining(target: string, paused: boolean) {
  const [seconds, setSeconds] = useState<number>();
  useEffect(() => {
    const deadline = Date.parse(target);
    let timer: number | undefined;
    function tick() {
      const remaining = deadline - Date.now();
      if (timer === undefined || !paused || remaining <= 0) {
        setSeconds(Math.max(0, Math.ceil(remaining / 1000)));
      }
      if (remaining > 0) {
        // Even when paused, replace the countdown at the deadline. Browsers
        // clamp long delays, so wake periodically for events over 24 days away.
        const delay = paused ? Math.min(remaining, 2_147_483_647) : ((remaining - 1) % 1000) + 1;
        timer = window.setTimeout(tick, delay);
      }
    }
    tick();
    return () => window.clearTimeout(timer);
  }, [target, paused]);
  return seconds;
}

export function SectionCountdown({ config, language }: { config: Settings; language?: string }) {
  const locale = language?.split("-")[0] === "tr" ? "tr" : "en";
  const labels = getMessages(locale).studio.sectionTime;
  const motion = useMotionPreference();
  const [pause, setPause] = useState<boolean>();
  const paused = pause ?? !motion.decorative;
  const remaining = useRemaining(config.target, paused);
  const date = useMemo(
    () =>
      new Intl.DateTimeFormat(locale === "tr" ? "tr-TR" : "en-GB", {
        dateStyle: "long",
        timeStyle: "medium",
        timeZone: config.timeZone,
      }).format(new Date(config.target)),
    [config.target, config.timeZone, locale],
  );
  const units = [
    [labels.days, 86_400, Number.POSITIVE_INFINITY],
    [labels.hours, 3600, 24],
    [labels.minutes, 60, 60],
    [labels.seconds, 1, 60],
  ] as const;
  return (
    <div className="@container grid min-w-0 justify-items-center gap-md py-lg">
      <time className="text-center font-medium" dateTime={config.target}>
        {date} · {config.timeZone}
      </time>
      {remaining === 0 && (
        <p className="text-center text-2xl font-semibold" role="status">
          {config.completion}
        </p>
      )}
      {remaining !== undefined && remaining > 0 && (
        <>
          <div
            aria-label={labels.countdown}
            aria-live="off"
            className="grid w-full max-w-2xl grid-cols-2 gap-sm @min-[28rem]:grid-cols-4"
            role="timer"
          >
            {units.map(([label, divisor, modulus]) => (
              <span
                className="grid min-w-0 gap-xs border-t border-border pt-sm text-center"
                key={label}
              >
                <strong className="text-3xl tracking-tight tabular-nums @min-[36rem]:text-5xl">
                  {String(Math.floor(remaining / divisor) % modulus).padStart(2, "0")}
                </strong>
                <span className="text-sm text-muted-foreground">{label}</span>
              </span>
            ))}
          </div>
          <Button
            className="min-h-11"
            onClick={() => setPause(!paused)}
            type="button"
            variant="outline"
          >
            {paused ? labels.resume : labels.pause}
          </Button>
        </>
      )}
    </div>
  );
}
