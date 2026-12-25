import { getMessages } from "@internal/config/i18n";
import { Button } from "@mystudio/ui/button";
import { HeroBlock } from "@mystudio/ui/hero-block";

import type { HomeActionProps } from "./types";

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
    />
  );
}
