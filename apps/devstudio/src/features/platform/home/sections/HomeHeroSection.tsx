import "./home.css";

import { getMessages } from "@internal/config/i18n";
import { Background } from "@mystudio/ui/background";
import { Button } from "@mystudio/ui/button";
import { Eyebrow } from "@mystudio/ui/eyebrow";
import { Section } from "@mystudio/ui/section";

import { homeButtonClass, homeEyebrowClass, homePrimaryButtonClass } from "./styles";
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
      className="home-hero-background @container mt-[calc(-1*var(--home-header-offset))] flex min-h-screen w-full flex-col justify-center pt-(--home-header-offset) [--aurora-accent:var(--primary)] [--home-header-offset:73px] max-[760px]:[--home-header-offset:65px]"
      effect="aurora"
      gradient="platform"
      radius="none"
    >
      <Section
        aria-labelledby="home-title"
        className="home-container home-hero relative grid max-w-none grid-cols-[minmax(0,1fr)] items-center gap-[70px] p-0 pt-[90px] pb-[85px] min-[1450px]:gap-[100px] max-[1001px]:gap-[35px] max-[1001px]:py-[65px] max-[761px]:gap-[43px] max-[761px]:py-[50px] @min-[67rem]:grid-cols-[minmax(0,1.22fr)_minmax(0,1fr)]"
      >
        <div className="home-hero-copy">
          <Eyebrow className={homeEyebrowClass}>
            <span className="size-[5px] rounded-[50%] bg-current [box-shadow:0_0_12px_color-mix(in_srgb,var(--primary)_50%,transparent)]" />{" "}
            {copy.eyebrow}
          </Eyebrow>
          <h1
            className="mx-0 my-[25px] text-[length:clamp(65px,6.2vw,90px)] leading-[1.02] font-[550] tracking-[-0.065em] max-[1001px]:text-[65px] max-[761px]:my-[20px] max-[761px]:text-[length:clamp(62px,12vw,80px)] max-[381px]:text-[59px]"
            id="home-title"
          >
            {copy.titleLine1}
            <br />
            <span className="text-[color:color-mix(in_srgb,var(--foreground)_76%,var(--primary))]">
              {copy.titleLine2}
              <br />
              {copy.titleLine3}
            </span>
          </h1>
          <p className="home-hero-description max-w-[420px] text-[15px] leading-[1.9] text-muted-foreground max-[761px]:max-w-[500px] max-[761px]:text-[14px]">
            {copy.description}
          </p>
          <div className="mt-[32px] mb-[25px] flex flex-wrap items-center gap-[26px] max-[761px]:mt-[27px] max-[761px]:gap-[23px]">
            <Button className={homePrimaryButtonClass} href={createHref ?? action.href}>
              {createHref ? copy.createWebsite : action.label} <span aria-hidden="true">↗</span>
            </Button>
            {createHref && action.signedIn && (
              <Button className={homeButtonClass} href={action.href} variant="outline">
                {action.label}
              </Button>
            )}
            <Button
              className="gap-[12px] border-b-border py-[9px] text-[12px] leading-[calc(1.25/0.875)] no-underline hover:no-underline [&:hover]:text-primary"
              href="#examples"
              variant="link"
            >
              {copy.exploreExamples} <span aria-hidden="true">→</span>
            </Button>
          </div>
          <div className="flex gap-[23px] text-[10px] text-muted-foreground max-[1001px]:gap-[13px] max-[1001px]:text-[9px] max-[761px]:gap-[20px] max-[761px]:text-[10px] max-[381px]:gap-[12px] max-[381px]:text-[9px]">
            {[copy.noCode, copy.privateUntilPublish].map((note) => (
              <span key={note}>
                <i aria-hidden="true" className="mr-[5px] text-primary not-italic">
                  ✓
                </i>{" "}
                {note}
              </span>
            ))}
          </div>
        </div>
        <HomeHeroOrbit />
      </Section>
    </Background>
  );
}
