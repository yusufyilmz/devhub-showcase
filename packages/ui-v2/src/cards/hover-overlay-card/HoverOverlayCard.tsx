import type { ReactNode } from "react";

import { cn } from "cn";

export type HoverOverlayMedia = "single" | "two";
export type HoverOverlayState = "default" | "hover";

export type HoverOverlayCardProps = {
  /** Figma `image` slot: the resting media. */
  image: ReactNode;
  /** Figma `hoverImage` slot: shown on hover or focus. Used only when `media` is `two`. */
  hoverImage?: ReactNode;
  /** Figma `Media`. Defaults to `two` when a hover image is given. */
  media?: HoverOverlayMedia;
  /** Figma `State`. `hover` forces the hover image, for previews and documentation. */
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
  const forced = state === "hover" && hasHover;

  return (
    <article
      className={cn(
        "group relative isolate aspect-video w-full overflow-hidden rounded-xl border border-border bg-muted",
        className,
      )}
      data-media={hasHover ? "two" : "single"}
      data-slot="hover-overlay-card"
      data-state={forced ? "hover" : "default"}
    >
      <div className="absolute inset-0" data-slot="hover-overlay-image">
        {image}
      </div>
      {hasHover ? (
        <div
          className={cn(
            "absolute inset-0 opacity-0 motion-safe:transition-opacity motion-safe:duration-200",
            forced
              ? "opacity-100"
              : "group-focus-within:opacity-100 motion-safe:[@media(hover:hover)]:group-hover:opacity-100",
          )}
          data-slot="hover-overlay-hover-image"
        >
          {hoverImage}
        </div>
      ) : null}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-foreground/85 via-foreground/20 to-transparent"
        data-slot="hover-overlay-scrim"
      />
      <div
        className="absolute inset-x-0 bottom-0 grid gap-1 p-4 text-background"
        data-slot="hover-overlay-copy"
      >
        <h3 className="text-base font-semibold leading-6">{title}</h3>
        {description ? <p className="text-sm leading-5 opacity-90">{description}</p> : null}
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
