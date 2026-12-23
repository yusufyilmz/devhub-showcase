import type { SiteMockupSize } from "./types";

export const displayFont =
  "[font-family:var(--portfolio-display)] [font-weight:var(--portfolio-heading-weight)]";

export const mediaClass =
  "block h-full min-h-0 w-full rounded-[var(--portfolio-radius,10px)] object-cover";

export const sizes = {
  card: {
    frame: "min-h-[300px]",
    heading: "text-[length:clamp(18px,2.2vw,26px)]",
    journalMedia: "h-[96px]",
    page: "text-[9px]",
    shopMedia: "h-[88px]",
    workMedia: "h-[92px]",
  },
  featured: {
    frame: "min-h-[452px] max-[761px]:min-h-[384px]",
    heading: "text-[length:clamp(24px,3.2vw,40px)]",
    journalMedia: "h-[150px]",
    page: "text-[11px]",
    shopMedia: "h-[150px]",
    workMedia: "h-[150px]",
  },
  large: {
    frame: "min-h-[420px] w-full",
    heading: "text-[length:clamp(26px,4vw,40px)]",
    journalMedia: "h-[180px]",
    page: "text-[12px]",
    shopMedia: "h-[180px]",
    workMedia: "h-[180px]",
  },
} satisfies Record<SiteMockupSize, Record<string, string>>;
