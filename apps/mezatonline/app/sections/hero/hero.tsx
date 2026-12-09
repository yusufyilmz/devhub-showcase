import Image from "next/image";
import Link from "next/link";

import { cn } from "cn";

import { Button } from "../../components/button";
import { landingContainerClassName } from "../shared/landing-layout";
import { HeroBackdrop } from "./hero-backdrop";
import { HeroBlock } from "./hero-block";
import type { HeroSectionOptions } from "./types";

/** DevHub `home-section/hero.tsx` — landing hero section. */
const mediaFrameClassName =
  "relative h-[clamp(30rem,calc(100dvh-15.5rem),40rem)] overflow-hidden rounded-[1.75rem]";

const onLightCopyClassName =
  "absolute inset-0 z-10 mx-0! grid h-full w-full! max-w-none! content-start px-8 py-12 text-foreground sm:px-10 sm:py-16 lg:grid-cols-2 lg:gap-[4.375rem] lg:py-[5rem] dark:text-background [&_h1]:wrap-normal [&_h1]:text-wrap [&_h1]:text-foreground [&_h1]:text-[clamp(3.5rem,6.2vw,5.625rem)] [&_h1]:font-medium [&_h1]:leading-[1.02] [&_h1]:tracking-[-0.065em] dark:[&_h1]:text-background [&_h1_span]:text-primary [&_i]:text-primary [&_p]:max-w-[26.25rem] [&_p]:text-[15px] [&_p]:leading-[1.9] [&_p]:text-foreground/70 dark:[&_p]:text-background/70 [&_div]:text-xs [&_div]:text-foreground/80 dark:[&_div]:text-background/80";

export function HeroSection({
  action,
  backgroundImage,
  description,
  eyebrow,
  footer,
  headingId = "home-title",
  notes,
  sectionId,
  secondaryHref,
  secondaryLabel,
  title,
  visual,
}: HeroSectionOptions) {
  return (
    <HeroBackdrop
      className={
        sectionId
          ? "flex min-h-[calc(100dvh-4.5rem)] snap-start flex-col justify-center"
          : undefined
      }
    >
      <div className={cn(sectionId && `${landingContainerClassName} flex flex-col`)}>
        <div
          className={cn(
            backgroundImage &&
              "rounded-[1.75rem] shadow-[0_20px_50px_color-mix(in_srgb,var(--foreground)_8%,transparent)]",
          )}
        >
          <div className={cn(backgroundImage ? mediaFrameClassName : undefined)}>
            {backgroundImage ? (
              <Image
                alt=""
                className="pointer-events-none object-cover object-[72%_center]"
                fill
                priority
                sizes="(min-width: 881px) 1200px, 100vw"
                src={backgroundImage}
              />
            ) : null}
            <HeroBlock
              actions={
                <>
                  <Button
                    asChild
                    className="min-h-12 gap-7 rounded-md px-5 text-xs font-semibold shadow-none"
                  >
                    <Link href={action.href}>
                      {action.label} <span aria-hidden="true">↗</span>
                    </Link>
                  </Button>
                  {secondaryHref ? (
                    <Button
                      asChild
                      className={cn(
                        "gap-3 border-b px-0 py-2 text-xs no-underline",
                        backgroundImage
                          ? "border-foreground/35 text-foreground hover:text-primary dark:border-background/35 dark:text-background"
                          : "border-border",
                      )}
                      variant="link"
                    >
                      <Link href={secondaryHref}>
                        {secondaryLabel ?? "Browse the catalog"} <span aria-hidden="true">→</span>
                      </Link>
                    </Button>
                  ) : null}
                </>
              }
              className={cn(
                backgroundImage
                  ? onLightCopyClassName
                  : sectionId && "relative mx-0! w-full! max-w-none!",
              )}
              description={description}
              eyebrow={eyebrow}
              headingId={headingId}
              headingLevel="h1"
              id={sectionId}
              notes={notes}
              title={title}
              variant="landing"
              visual={visual}
            />
          </div>
        </div>
        {footer}
      </div>
    </HeroBackdrop>
  );
}
