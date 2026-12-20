import "./home.css";

import { getMessages } from "@internal/config/i18n";
import { Background } from "@mydevstudio/ui/background";
import { Button } from "@mydevstudio/ui/button";
import { Section } from "@mydevstudio/ui/section";

import type { HomeActionProps } from "./types";

const dotPositions = ["top-0 left-1/2", "top-1/2 left-full", "top-full left-1/2", "top-1/2 left-0"];

function HomeHeroOrbit() {
  return (
    <div
      aria-hidden="true"
      className="home-hero-orbit pointer-events-none relative isolate mx-auto aspect-square w-[calc(100%-0.5rem)] max-w-[400px] @min-[67rem]:max-w-[510px]"
    >
      <div className="home-hero-orbit-light" />
      <div className="home-orbit home-orbit-a" />
      <div className="home-orbit home-orbit-b" />
      <div className="home-orbit home-orbit-c">
        {dotPositions.map((position) => (
          <span
            className={`absolute size-3 -translate-1/2 rounded-full border-2 border-background bg-primary opacity-80 shadow-[0_0_14px_var(--primary)] ${position}`}
            key={position}
          />
        ))}
      </div>
    </div>
  );
}

export function HomeHeroSection({ action, createHref, locale = "en" }: HomeActionProps) {
  const { homeHeroSection: copy } = getMessages(locale).home;
  return (
    <Background
      className="home-hero-background @container"
      effect="aurora"
      gradient="platform"
      radius="none"
    >
      <Section
        aria-labelledby="home-title"
        className="home-container home-hero home-hero-backdrop max-w-none p-0"
      >
        <div className="home-hero-copy">
          <p className="home-eyebrow">
            <span /> {copy.eyebrow}
          </p>
          <h1 id="home-title">
            {copy.titleLine1}
            <br />
            <span>
              {copy.titleLine2}
              <br />
              {copy.titleLine3}
            </span>
          </h1>
          <p className="home-hero-description">{copy.description}</p>
          <div className="home-hero-actions">
            <Button className="home-button home-button-primary" href={createHref ?? action.href}>
              {createHref ? copy.createWebsite : action.label} <span aria-hidden="true">↗</span>
            </Button>
            {createHref && action.signedIn && (
              <Button className="home-button" href={action.href} variant="outline">
                {action.label}
              </Button>
            )}
            <Button className="home-example-link" href="#examples" variant="link">
              {copy.exploreExamples} <span aria-hidden="true">→</span>
            </Button>
          </div>
          <div className="home-hero-notes">
            {[copy.noCode, copy.privateUntilPublish].map((note) => (
              <span key={note}>
                <i aria-hidden="true">✓</i> {note}
              </span>
            ))}
          </div>
        </div>
        <HomeHeroOrbit />
      </Section>
    </Background>
  );
}
