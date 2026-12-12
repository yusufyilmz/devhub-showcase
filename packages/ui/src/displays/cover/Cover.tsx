import type { ComponentProps, ReactNode } from "react";

import { Upload } from "lucide-react";

import { Button } from "../../actions/button";
import { cn } from "../../theme/cn";
import { Typography } from "../../typography/typography";

export type CoverProps = Omit<ComponentProps<"div">, "children"> & {
  name: string;
  /** Cover media. Omit to show the theme gradient. */
  coverSrc?: string;
  avatarSrc?: string;
  viewport?: "desktop" | "tablet" | "mobile";
  viewer?: "owner" | "visitor";
  /** Owners see a change-cover action. Visitors can pass their own actions, such as Connect. */
  onChangeCover?: () => void;
  changeCoverLabel?: string;
  /** Actions shown beside the name, typically for visitors. */
  actions?: ReactNode;
};

/** Profile header: cover media, an overlapping avatar, the name and one action slot. */
export function Cover({
  name,
  coverSrc,
  avatarSrc,
  viewport = "desktop",
  viewer = "visitor",
  onChangeCover,
  changeCoverLabel = "Change cover",
  actions,
  className,
  ...props
}: CoverProps) {
  // An explicit viewport caps the layout. Narrow containers can still stack the profile.
  const desktop = viewport === "desktop";
  const tablet = viewport !== "mobile";
  const initials = name
    .trim()
    .split(/\s+/)
    .map((word) => word.charAt(0))
    .slice(0, 2)
    .join("")
    .toUpperCase();

  return (
    <div
      className={cn("@container/cover bg-card", className)}
      data-slot="cover"
      data-viewer={viewer}
      data-viewport={viewport}
      {...props}
    >
      <div
        className={cn(
          "min-h-[23.375rem] pb-(--spacing-s)",
          tablet && "@2xl/cover:min-h-[28.875rem]",
          desktop && "@4xl/cover:min-h-0 @4xl/cover:pb-md",
        )}
      >
        <div
          className={cn(
            "relative h-[13.75rem] overflow-hidden rounded-xl bg-muted",
            tablet && "@2xl/cover:h-74",
            desktop && "@4xl/cover:h-[22.125rem]",
          )}
        >
          {coverSrc ? (
            // biome-ignore lint/performance/noImgElement: caller-supplied cover of unknown size; the browser loads it directly.
            <img alt="" className="absolute inset-0 size-full object-cover" src={coverSrc} />
          ) : (
            <div className="absolute inset-0 bg-linear-to-br from-primary/36 to-card bg-card" />
          )}
          <div
            aria-hidden="true"
            className={cn(
              "absolute inset-0 bg-[rgb(var(--clr-platform-dark-background-rgb)/0.16)]",
              desktop && "@4xl/cover:bg-[rgb(var(--clr-platform-dark-background-rgb)/0.56)]",
            )}
          />
          {viewer === "owner" && onChangeCover && (
            <Button
              className="absolute top-(--spacing-md) right-(--spacing-md)"
              onClick={onChangeCover}
              presentation="expressive"
              size="md"
              startIcon={<Upload />}
              variant="outline"
            >
              {changeCoverLabel}
            </Button>
          )}
        </div>
        <div
          className={cn(
            "relative -mt-12 flex flex-col items-center gap-sm px-lg",
            tablet && "@2xl/cover:-mt-15",
            desktop &&
              "@4xl/cover:-mt-17 @4xl/cover:flex-row @4xl/cover:items-start @4xl/cover:gap-lg",
          )}
        >
          <span
            aria-hidden={avatarSrc ? undefined : "true"}
            className={cn(
              "grid shrink-0 place-items-center overflow-hidden rounded-full border-4 border-card bg-muted font-semibold text-muted-foreground",
              "size-24",
              tablet && "@2xl/cover:size-30",
              desktop && "@4xl/cover:size-34",
            )}
          >
            {avatarSrc ? (
              // biome-ignore lint/performance/noImgElement: caller-supplied avatar; the browser loads it directly.
              <img alt={name} className="size-full object-cover" src={avatarSrc} />
            ) : (
              initials
            )}
          </span>
          <div
            className={cn(
              "flex min-w-0 max-w-full flex-col items-center gap-sm text-center",
              desktop &&
                "@4xl/cover:flex-row @4xl/cover:gap-md @4xl/cover:pt-1.25 @4xl/cover:text-left",
            )}
          >
            <Typography
              as="h1"
              className={cn(
                "max-w-full text-2xl leading-[1.8125rem] font-semibold tracking-[-0.03em] wrap-anywhere text-foreground",
                tablet && "@2xl/cover:text-[2.125rem] @2xl/cover:leading-[2.4375rem]",
                desktop &&
                  "@4xl/cover:truncate @4xl/cover:text-[rgb(var(--clr-platform-dark-foreground-rgb))]",
              )}
              variant="inherit"
            >
              {name}
            </Typography>
            {actions}
          </div>
        </div>
      </div>
    </div>
  );
}
