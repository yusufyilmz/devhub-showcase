/**
 * The floating bar of the public site header. The glass itself is data-material="floating"
 * (theme effects/materials.css); this adds the shape and the primary hairline under the bar.
 */
export const barSurfaceClass =
  "relative rounded-2xl text-card-foreground after:pointer-events-none after:absolute after:inset-x-10 after:-bottom-px after:h-px after:bg-linear-to-r after:from-transparent after:via-primary/30 after:to-transparent";
