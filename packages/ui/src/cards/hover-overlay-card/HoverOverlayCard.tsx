import type { ReactNode } from "react";

import { cn } from "@shared/theme/cn";

import { Typography } from "../../typography/typography";

export type HoverOverlayMedia = "single" | "two";
export type HoverOverlayState = "default" | "hover";

export type HoverOverlayCardProps = {
  /** Figma `image` slot: the resting media. */
  image: ReactNode;
  /** Figma `hoverImage` slot: shown on hover or focus. Used only when `media` is `two`. */
  hoverImage?: ReactNode;
  /** Figma `Media`. Defaults to `two` when a hover image is given. */
  media?: HoverOverlayMedia;
  /** Figma `State`. `hover` previews the image swap or zoom. */
  state?: HoverOverlayState;
  /** Figma `title`. */
  title: ReactNode;
  /** Figma `description`. */
  description?: ReactNode;
  /** Makes the whole card a link. Keyboard focus shows the hover image, like the pointer does. */
  href?: string;
  className?: string;
};

/**
 * Media card with copy over a readable scrim. The hover image appears on pointer hover (fine
 * pointers only) and on keyboard focus. The copy is always visible, so touch and keyboard users
 * lose no information.
 */
export function HoverOverlayCard({
  className,
  description,
  hoverImage,
  href,
  image,
  media,
  state = "default",
  title,
}: HoverOverlayCardProps) {
  const hasHover = (media ?? (hoverImage ? "two" : "single")) === "two" && hoverImage != null;
  const forced = state === "hover";

  return (
    <article
      className={cn(
        "group relative isolate aspect-video w-full overflow-hidden rounded-xl border border-border bg-muted shadow-md",
        className,
      )}
      data-media={hasHover ? "two" : "single"}
      data-slot="hover-overlay-card"
      data-state={forced ? "hover" : "default"}
    >
      <div
        className={cn(
          "absolute inset-0",
          !hasHover &&
            "motion-safe:transition-transform motion-safe:duration-[calc(var(--transition-medium)*var(--motion-scale,1))]",
          !hasHover &&
            (forced
              ? "motion-safe:[scale:calc(1_+_0.03*var(--motion-scale,1))]"
              : "motion-safe:[@media(hover:hover)_and_(pointer:fine)]:group-hover:[scale:calc(1_+_0.03*var(--motion-scale,1))] motion-safe:group-focus-within:[scale:calc(1_+_0.03*var(--motion-scale,1))]"),
        )}
        data-slot="hover-overlay-image"
      >
        {image}
      </div>
      {hasHover ? (
        <div
          className={cn(
            "absolute inset-0 opacity-0 motion-safe:transition-opacity motion-safe:duration-[calc(var(--transition-medium)*var(--motion-scale,1))]",
            forced
              ? "opacity-100"
              : "group-focus-within:opacity-100 [@media(hover:hover)_and_(pointer:fine)]:group-hover:opacity-100",
          )}
          data-slot="hover-overlay-hover-image"
        >
          {hoverImage}
        </div>
      ) : null}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-(--clr-black)/95 via-(--clr-black)/65 to-transparent"
        data-slot="hover-overlay-scrim"
      />
      <div
        className="absolute inset-x-0 bottom-0 grid gap-xs p-md text-(color:--clr-white)"
        data-slot="hover-overlay-copy"
      >
        <Typography as="h3" className="text-lg font-semibold leading-6" variant="inherit">
          {title}
        </Typography>
        {description ? (
          <Typography as="p" className="text-sm leading-5 opacity-90" variant="inherit">
            {description}
          </Typography>
        ) : null}
      </div>
      {href ? (
        <a
          className="absolute inset-0 z-10 rounded-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
          href={href}
        >
          <span className="sr-only">{title}</span>
        </a>
      ) : null}
    </article>
  );
}
