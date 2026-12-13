/**
 * The floating material supplies the glass and elevation. The broader shadow below
 * the bar and the narrow highlight both fade before the corners.
 */
export const barSurfaceClass = [
  "relative rounded-2xl text-card-foreground",
  "before:pointer-events-none before:absolute before:inset-x-4 before:top-full before:h-5 before:bg-[radial-gradient(ellipse_50%_100%_at_top,var(--primary),transparent)] before:opacity-[calc(0.16*var(--shadow-level,1))]",
  "after:pointer-events-none after:absolute after:inset-x-10 after:-bottom-px after:h-px after:bg-linear-to-r after:from-transparent after:via-primary/60 after:to-transparent after:drop-shadow-[0_2px_4px_color-mix(in_srgb,var(--primary)_calc(65%*var(--shadow-level,1)),transparent)]",
].join(" ");
