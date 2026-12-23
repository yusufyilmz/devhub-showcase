/*
 * The marketing look for `RevealCard`. The heading, brief and details are internal to the card,
 * so they are styled through descendant selectors.
 */
export const featureCardClass = [
  "feature-block-card rounded-[14px] [align-self:start] p-[32px] max-[701px]:p-[24px]",
  "border-s-[3px] border-s-primary [@media(hover:hover)_and_(pointer:fine)]:hover:border-s-primary",
  "bg-[linear-gradient(135deg,color-mix(in_srgb,var(--primary)_8%,transparent),transparent_65%)]",
  "[&_h3]:mt-[21px] [&_h3]:mb-[15px] [&_h3]:text-[length:clamp(26px,3vw,36px)] [&_h3]:leading-[1.25] [&_h3]:font-medium [&_h3]:tracking-[-0.04em]",
  "[&_[data-slot=reveal-card-brief]_p]:max-w-[390px] [&_[data-slot=reveal-card-brief]_p]:text-[12px] [&_[data-slot=reveal-card-brief]_p]:leading-[1.85]",
  "[&_[data-slot=reveal-card-details]_p]:max-w-[56ch] [&_[data-slot=reveal-card-details]_p]:text-[14px] [&_[data-slot=reveal-card-details]_p]:leading-[1.65] [&_[data-slot=reveal-card-details]_p]:text-foreground",
  "[&_[data-reveal-toggle]]:mt-[20px]",
].join(" ");
