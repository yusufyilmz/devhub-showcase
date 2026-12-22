/** Small label above homepage headings. Overrides the shared `Eyebrow` look. */
export const homeEyebrowClass =
  "flex items-center gap-[9px] font-[family-name:var(--font-geist-mono),monospace] text-[10px] leading-[1.6] tracking-[0.13em] text-muted-foreground normal-case";

/** Call-to-action `Button` shared by the hero, library and closing sections. */
export const homeButtonClass =
  "inline-flex min-h-[48px] items-center justify-center gap-[30px] rounded-[6px] px-[20px] py-[14px] text-[12px] leading-[calc(1.25/0.875)] font-[650] no-underline transition-[transform,box-shadow] duration-200 ease-[ease] motion-reduce:transition-none [&:hover]:[box-shadow:0_7px_24px_color-mix(in_srgb,var(--primary)_15%,transparent)] [&:hover]:[transform:translateY(-2px)] motion-reduce:[&:hover]:[transform:none]";

export const homePrimaryButtonClass = `${homeButtonClass} bg-primary text-background [&:hover]:bg-primary`;

/**
 * Homepage look for the studio `RevealCard`. The heading, brief and details are
 * internal to the card, so they are styled through descendant selectors.
 * `home-feature-card` carries only the scroll animation in `home.css`.
 */
export const featureCardClass = [
  "home-feature-card rounded-[14px] [align-self:start] p-[32px] max-[701px]:p-[24px]",
  "border-s-[3px] border-s-primary [@media(hover:hover)_and_(pointer:fine)]:hover:border-s-primary",
  "bg-[linear-gradient(135deg,color-mix(in_srgb,var(--primary)_8%,transparent),transparent_65%)]",
  "[&_h3]:mt-[21px] [&_h3]:mb-[15px] [&_h3]:text-[length:clamp(26px,3vw,36px)] [&_h3]:leading-[1.25] [&_h3]:font-medium [&_h3]:tracking-[-0.04em]",
  "[&_[data-slot=reveal-card-brief]_p]:max-w-[390px] [&_[data-slot=reveal-card-brief]_p]:text-[12px] [&_[data-slot=reveal-card-brief]_p]:leading-[1.85]",
  "[&_[data-slot=reveal-card-details]_p]:max-w-[56ch] [&_[data-slot=reveal-card-details]_p]:text-[14px] [&_[data-slot=reveal-card-details]_p]:leading-[1.65] [&_[data-slot=reveal-card-details]_p]:text-foreground",
  "[&_[data-reveal-toggle]]:mt-[20px]",
].join(" ");
