export const heroSurfaceStyles = {
  cinematicCopy:
    "grid min-h-[45rem] min-w-0 content-center justify-items-center gap-lg px-lg py-20 text-center @min-[48rem]:min-h-[42.5rem] @min-[64rem]:min-h-[45rem]",
  cinematicToggle:
    "absolute end-(--spacing-lg) bottom-(--spacing-lg) z-20 min-h-11 max-w-[calc(100%-2*var(--spacing-lg))] whitespace-normal border-white/40 bg-black/25 text-white hover:border-white/70 hover:bg-black/50 focus-visible:outline-white",
  element1:
    "hero-surface-plain relative isolate w-full before:pointer-events-none before:absolute before:top-[4%] before:right-0 before:-z-10 before:aspect-square before:w-[min(48vw,640px)] before:rounded-full before:border before:border-[color-mix(in_srgb,var(--primary)_8%,transparent)] before:shadow-[0_0_0_64px_color-mix(in_srgb,var(--primary)_3%,transparent),0_0_0_128px_color-mix(in_srgb,var(--primary)_2%,transparent)] before:content-[''] max-[767px]:before:top-[15%] max-[767px]:before:w-[60vw] max-[767px]:before:opacity-60 [&_.hero-orbit]:hidden",
  element2:
    "hero-surface relative isolate w-full overflow-hidden [--pattern-ink:color-mix(in_srgb,currentColor_12%,transparent)] bg-card [&_.hero-orbit]:hidden",
  element3: "hero-surface-media pointer-events-none absolute inset-0 size-full object-cover",
  element6:
    "hero-surface-shade pointer-events-none absolute inset-0 z-10 size-full bg-black/68 in-data-[overlay=strong]:bg-black/80",
  element7: "hero-surface-content relative z-20 px-[clamp(20px,4vw,56px)] text-white",
  element8:
    "hero-surface-toggle relative z-20 mx-md mb-md h-auto min-h-9 border-border/75 bg-card px-sm py-xs text-card-foreground",
  motionMedia: "hero-surface-media pointer-events-none absolute inset-0 size-full object-cover",
} as const;
