"use client";

import { type ReactNode, useState } from "react";

import { Pause, Play } from "lucide-react";

import type { Locale } from "@internal/config/i18n";
import { Button } from "@mystudio/ui/button";
import { PageHeading } from "@mystudio/ui/page-heading";
import { TypedPhrases } from "@mystudio/ui/typed-phrases";

import { homeCopy } from "@/config/home/copy";

/** The hero heading with its typed second line. The pause control sits beside the actions. */
export function HeroHeading({
  actions,
  children,
  locale,
}: {
  actions: ReactNode;
  children: ReactNode;
  locale: Locale;
}) {
  const [paused, setPaused] = useState(false);
  const copy = homeCopy[locale];
  const Icon = paused ? Play : Pause;
  return (
    <PageHeading
      actions={
        <>
          {actions}
          <Button
            aria-label={paused ? copy.play : copy.pause}
            onClick={() => setPaused((value) => !value)}
            presentation="icon"
            variant="ghost"
          >
            <Icon aria-hidden="true" />
          </Button>
        </>
      }
      className="[&_h1]:text-[clamp(2.6rem,6.1vw,5.5rem)] [&_h1]:tracking-[-0.06em]"
      heading={{
        accent: <TypedPhrases loop paused={paused} phrases={copy.phrases} />,
        eyebrow: copy.eyebrow,
        level: 1,
        title: copy.title,
      }}
      {...{ role: "cinematic" as const }}
    >
      {children}
    </PageHeading>
  );
}
