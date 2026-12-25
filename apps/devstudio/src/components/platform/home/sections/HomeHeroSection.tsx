import Image from "next/image";

import { getMessages } from "@internal/config/i18n";
import { Button } from "@mystudio/ui/button";
import { HeroBlock } from "@mystudio/ui/hero-block";

import type { HomeActionProps } from "@/types/sections/types";

export function HomeHeroSection({ action, createHref, locale = "en" }: HomeActionProps) {
  const { homeHeroSection: copy } = getMessages(locale).home;
  return (
    <HeroBlock
      actions={
        <>
          <Button href={createHref ?? action.href} size="landing">
            {createHref ? copy.createWebsite : action.label} <span aria-hidden="true">↗</span>
          </Button>
          {createHref && action.signedIn && (
            <Button href={action.href} size="landing" variant="outline">
              {action.label}
            </Button>
          )}
          <Button href="#examples" size="landing" variant="link">
            {copy.exploreExamples} <span aria-hidden="true">→</span>
          </Button>
        </>
      }
      // The backdrop starts behind the sticky header.
      className="mt-[calc(-1*var(--home-header-offset))] pt-(--home-header-offset) [--home-header-offset:73px] max-[760px]:[--home-header-offset:65px]"
      description={copy.description}
      eyebrow={copy.eyebrow}
      headingId="home-title"
      headingLevel="h1"
      layout="hero-orbit"
      light="fold"
      notes={[copy.noCode, copy.privateUntilPublish].map((note) => (
        <span key={note}>
          <i aria-hidden="true">✓</i> {note}
        </span>
      ))}
      title={
        <>
          {copy.titleLine1}
          <br />
          <span>
            {copy.titleLine2}
            <br />
            {copy.titleLine3}
          </span>
        </>
      }
      visual={
        // Beside the copy the artwork grows into the gap and ends level with the page header.
        <div
          aria-hidden="true"
          className="pointer-events-none relative isolate mx-auto w-full max-w-[34rem] @min-[67rem]:mx-0 @min-[67rem]:-ms-[14%] @min-[67rem]:w-[114%] @min-[67rem]:max-w-none"
        >
          <span className="absolute -inset-[12%] -z-10 rounded-full bg-radial from-primary/25 to-transparent to-65%" />
          <Image
            alt=""
            className="h-auto w-full drop-shadow-2xl"
            height={1254}
            loading="eager"
            sizes="(max-width: 1071px) min(100vw, 544px), 592px"
            src="/home/studio-backdrop.webp"
            width={1254}
          />
        </div>
      }
    />
  );
}
