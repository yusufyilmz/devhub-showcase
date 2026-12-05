"use client";

import Image from "next/image";
import { useId, useState } from "react";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

import { getMessages, type Locale } from "@shared/i18n";

import { StudioButton } from "../buttons/studio-button";
import { Card } from "../cards";

const pages = [
  { id: "portfolio", position: "top-0 left-1/2" },
  { id: "blog", position: "top-1/2 left-full" },
  { id: "fitness", position: "top-full left-1/2" },
  { id: "showroom", position: "top-1/2 left-0" },
] as const;

const artwork = {
  blog: ["blog-cover"],
  portfolio: ["atlas-interface", "orbit-brand"],
  showroom: ["shop-vase", "shop-lamp", "shop-mug"],
} as const;

type PageId = (typeof pages)[number]["id"];

function PreviewArtwork({ page }: { page: PageId }) {
  if (page === "fitness") {
    return (
      <div className="flex min-h-0 flex-1 items-end gap-1.5 rounded-lg border border-border bg-muted/50 px-3 py-2">
        {["h-1/3", "h-1/2", "h-2/5", "h-2/3", "h-3/5", "h-4/5", "h-full"].map((height) => (
          <span
            className={`w-full rounded-xs bg-primary/35 last:bg-primary ${height}`}
            key={height}
          />
        ))}
      </div>
    );
  }

  return (
    <div className="flex min-h-0 flex-1 gap-1.5">
      {artwork[page].map((image) => (
        <div
          className="relative min-w-0 flex-1 overflow-hidden rounded-md border border-border bg-muted"
          key={image}
        >
          <Image
            alt=""
            className={page === "blog" ? "object-cover object-[center_62%]" : "object-cover"}
            fill
            sizes={page === "blog" ? "320px" : "160px"}
            src={`/examples/${image}.svg`}
          />
        </div>
      ))}
    </div>
  );
}

export function LivingWebsiteCanvas({ locale = "en" }: { locale?: Locale }) {
  const { orbit } = getMessages(locale).home.homeHeroSection;
  const [active, setActive] = useState<(typeof pages)[number]>(pages[0]);
  const reduceMotion = useReducedMotion();
  const previewId = useId();
  const page = orbit.pages[active.id];

  return (
    <fieldset
      aria-label={orbit.label}
      className="home-orbit-controls pointer-events-auto relative m-0 aspect-square min-w-0 select-none border-0 p-0"
    >
      <div aria-hidden="true" className="home-orbit home-orbit-a" />
      <div aria-hidden="true" className="home-orbit home-orbit-b" />
      <div className="home-orbit home-orbit-c z-10">
        {pages.map((item) => {
          const label = orbit.pages[item.id].label;
          return (
            <StudioButton
              aria-controls={previewId}
              aria-label={label}
              aria-pressed={active.id === item.id}
              className={`pointer-events-auto absolute grid size-11 -translate-1/2 cursor-pointer place-items-center rounded-full focus-visible:outline-2 focus-visible:outline-ring ${item.position}`}
              key={item.id}
              onClick={() => setActive(item)}
              onFocus={() => setActive(item)}
              onMouseEnter={() => setActive(item)}
              title={label}
              type="button"
              variant="unstyled"
            >
              <span
                aria-hidden="true"
                className={`rounded-full border-2 border-background bg-primary shadow-[0_0_14px_var(--primary)] motion-safe:transition-[width,height,opacity] ${active.id === item.id ? "size-4" : "size-3 opacity-80"}`}
              />
            </StudioButton>
          );
        })}
      </div>

      <Card
        className="absolute top-1/2 left-1/2 flex aspect-[16/11] w-[74%] max-w-[320px] -translate-1/2 flex-col overflow-hidden shadow-xl"
        id={previewId}
        interaction="static"
        layout="plain"
      >
        <div className="flex shrink-0 items-center gap-2 border-b border-border bg-muted/65 px-2.5 py-1.5">
          <span aria-hidden="true" className="flex gap-0.5">
            <i className="size-1 rounded-full bg-muted-foreground/60" />
            <i className="size-1 rounded-full bg-muted-foreground/60" />
            <i className="size-1 rounded-full bg-muted-foreground/60" />
          </span>
          <span
            aria-hidden="true"
            className="min-w-0 flex-1 truncate rounded bg-background px-2 text-center font-mono text-[8px] leading-4 text-muted-foreground"
          >
            yoursite.mydevstudio.app
          </span>
          <span aria-live="polite" className="sr-only">
            {page.label}
          </span>
        </div>

        <AnimatePresence initial={false} mode="wait">
          <motion.div
            animate={{ opacity: 1, scale: 1 }}
            aria-hidden="true"
            className="flex min-h-0 flex-1 flex-col gap-1.5 p-2.5 @sm:p-3"
            data-preview={active.id}
            exit={reduceMotion ? undefined : { opacity: 0, scale: 0.985 }}
            initial={reduceMotion ? false : { opacity: 0, scale: 0.985 }}
            key={active.id}
            transition={{ duration: reduceMotion ? 0 : 0.18, ease: "easeOut" }}
          >
            <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-0.5 border-b border-border pb-1.5">
              <strong className="text-[11px] leading-tight text-primary">{page.label}</strong>
              <span className="text-[8px] leading-tight text-muted-foreground">{page.nav}</span>
            </div>
            <div className="pt-0.5">
              <p className="text-sm leading-tight font-semibold tracking-tight text-card-foreground @sm:text-lg">
                {page.title}
              </p>
              <p className="text-[9px] leading-tight text-muted-foreground">{page.detail}</p>
            </div>
            <PreviewArtwork page={active.id} />
          </motion.div>
        </AnimatePresence>
      </Card>
    </fieldset>
  );
}
