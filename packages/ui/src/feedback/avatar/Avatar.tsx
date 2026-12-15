"use client";

import { type ComponentProps, useState } from "react";

import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@shared/theme/cn";

import { isMediaUrl } from "../../displays/media/sources";

export const avatarVariants = cva(
  "relative inline-flex shrink-0 items-center justify-center overflow-visible rounded-full bg-muted font-normal text-muted-foreground shadow-md select-none",
  {
    defaultVariants: { size: "default" },
    variants: {
      size: {
        default: "size-8 text-sm leading-4.5",
        lg: "size-10 text-sm leading-4.5",
        profile:
          "size-24 text-[length:calc(1.625rem*var(--text-scale))] leading-[1.1] font-semibold",
        "profile-lg":
          "size-40 text-[length:calc(3.75rem*var(--text-scale))] leading-[1.1] font-semibold",
        sm: "size-6 text-xs leading-4",
      },
    },
  },
);

const badgeSize = {
  default: "size-2.5",
  lg: "size-3",
  profile: "size-5",
  "profile-lg": "size-7",
  sm: "size-2",
} as const;

export type AvatarVariants = VariantProps<typeof avatarVariants>;

export type AvatarProps = Omit<ComponentProps<"span">, "children"> &
  AvatarVariants & {
    /** Initials shown when no image is given. Keep them short, such as "AL". */
    initials: string;
    /** Profile image. Only http(s) and same-origin paths render; otherwise the initials show. */
    src?: string;
    /** Describes the image. Use an empty string when the initials already name the person. */
    alt?: string;
    /** Shows a small presence dot. Its meaning must also be given in text nearby. */
    showBadge?: boolean;
  };

/** A round identity marker that shows an image or initials, with an optional presence dot. */
export function Avatar({
  className,
  size = "default",
  initials,
  src,
  alt = "",
  showBadge = false,
  ...props
}: AvatarProps) {
  const [failedSrc, setFailedSrc] = useState<string>();
  const showImage = isMediaUrl(src) && src !== failedSrc;
  // Initials that stand in for an unusable image keep its description.
  const fallbackLabel = src && alt ? alt : undefined;

  return (
    <span
      className={cn(avatarVariants({ size }), className)}
      data-appearance={showImage ? "image" : "fallback"}
      data-size={size}
      data-slot="avatar"
      {...props}
    >
      {showImage ? (
        // biome-ignore lint/performance/noImgElement: user profile URLs are not build-time assets, so next/image optimisation does not apply
        <img
          alt={alt}
          className="size-full rounded-full object-cover"
          loading="lazy"
          onError={() => setFailedSrc(src)}
          referrerPolicy="no-referrer"
          src={src}
        />
      ) : fallbackLabel ? (
        <span aria-label={fallbackLabel} className="uppercase" role="img">
          {initials}
        </span>
      ) : (
        <span aria-hidden={alt ? undefined : "true"} className="uppercase">
          {initials}
        </span>
      )}
      {showBadge ? (
        <span
          aria-hidden="true"
          className={cn(
            "absolute right-0 bottom-0 rounded-full border-2 border-background bg-primary",
            badgeSize[size ?? "default"],
          )}
          data-slot="avatar-badge"
        />
      ) : null}
    </span>
  );
}
