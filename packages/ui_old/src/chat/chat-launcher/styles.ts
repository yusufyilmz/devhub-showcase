export const chatLauncherStyles = {
  section: "home-container home-chat-launcher relative py-16",
  /** Fade the decorative layer into the homepage canvas at the top edge. */
  window:
    "overflow-hidden rounded-3xl [&>[data-chat-backdrop]]:[mask-image:linear-gradient(to_bottom,transparent,black_clamp(72px,10vw,112px))]",
} as const;
