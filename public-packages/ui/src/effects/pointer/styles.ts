export const mouseCircleStyles = {
  glow: "pointer-events-none fixed top-0 left-0 z-20 size-[clamp(10rem,24vw,16rem)] rounded-full bg-[radial-gradient(circle,color-mix(in_srgb,var(--primary)_10%,transparent),transparent_68%)] opacity-0 [filter:opacity(var(--effect-allow-pointer-effects,1))] motion-reduce:hidden motion-safe:transition-opacity",
} as const;
