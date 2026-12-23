import "./orbit-hero.css";

import { Background } from "../../layout/background";
import { Section } from "../../sections/core/section";
import { landingEyebrowClass } from "../../sections/core/section-heading/styles";
import { cn } from "../../styles/cn";
import { Eyebrow } from "../../typography/eyebrow";
import type { HeroBlockProps } from "./types";

const dotPositions = ["top-0 left-1/2", "top-1/2 left-full", "top-full left-1/2", "top-1/2 left-0"];

function OrbitRings() {
  return (
    <div
      aria-hidden="true"
      className="hero-orbit pointer-events-none relative isolate mx-auto aspect-square w-[calc(100%-0.5rem)] max-w-[400px] @min-[67rem]:max-w-[510px]"
    >
      <div className="hero-orbit-light" />
      <div className="hero-orbit-ring" />
      <div className="hero-orbit-ring hero-orbit-ring-inner" />
      <div className="hero-orbit-ring hero-orbit-ring-outer">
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

/** The `hero-orbit` layout: large copy beside rings, filling the first screen. */
export function OrbitHero({
  title,
  headingId,
  headingLevel: Heading = "h2",
  eyebrow,
  description,
  actions,
  notes,
  visual,
  alignment: _alignment,
  background: _background,
  layout,
  className,
  children,
  ...props
}: HeroBlockProps) {
  return (
    <Background
      className={cn(
        "hero-orbit-backdrop @container flex min-h-screen w-full flex-col justify-center [--aurora-accent:var(--primary)]",
        className,
      )}
      effect="aurora"
      gradient="platform"
      radius="none"
    >
      <Section
        aria-labelledby={headingId}
        className="grid grid-cols-[minmax(0,1fr)] items-center gap-[70px] pt-[90px] pb-[85px] min-[1450px]:gap-[100px] max-[1001px]:gap-[35px] max-[1001px]:py-[65px] max-[761px]:gap-[43px] max-[761px]:py-[50px] @min-[67rem]:grid-cols-[minmax(0,1.22fr)_minmax(0,1fr)]"
        data-section-layout={layout}
        layout="landing"
        {...props}
      >
        <div className="hero-orbit-copy">
          {eyebrow && (
            <Eyebrow className={landingEyebrowClass}>
              <span className="size-[5px] rounded-[50%] bg-current [box-shadow:0_0_12px_color-mix(in_srgb,var(--primary)_50%,transparent)]" />{" "}
              {eyebrow}
            </Eyebrow>
          )}
          <Heading
            className="mx-0 my-[25px] text-[length:clamp(65px,6.2vw,90px)] leading-[1.02] font-[550] tracking-[-0.065em] max-[1001px]:text-[65px] max-[761px]:my-[20px] max-[761px]:text-[length:clamp(62px,12vw,80px)] max-[381px]:text-[59px] [&>span]:text-[color:color-mix(in_srgb,var(--foreground)_76%,var(--primary))]"
            id={headingId}
          >
            {title}
          </Heading>
          {description && (
            <p className="max-w-[420px] text-[15px] leading-[1.9] text-muted-foreground max-[761px]:max-w-[500px] max-[761px]:text-[14px]">
              {description}
            </p>
          )}
          {actions && (
            <div className="mt-[32px] mb-[25px] flex flex-wrap items-center gap-[26px] max-[761px]:mt-[27px] max-[761px]:gap-[23px]">
              {actions}
            </div>
          )}
          {notes && (
            <div className="flex gap-[23px] text-[10px] text-muted-foreground max-[1001px]:gap-[13px] max-[1001px]:text-[9px] max-[761px]:gap-[20px] max-[761px]:text-[10px] max-[381px]:gap-[12px] max-[381px]:text-[9px] [&_i]:mr-[5px] [&_i]:text-primary [&_i]:not-italic">
              {notes}
            </div>
          )}
        </div>
        {visual ?? <OrbitRings />}
        {children}
      </Section>
    </Background>
  );
}
