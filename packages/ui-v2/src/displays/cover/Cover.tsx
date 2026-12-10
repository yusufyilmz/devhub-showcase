import type { ComponentProps, ReactNode } from "react";

import { cn } from "cn";
import { Upload } from "lucide-react";

import { StudioButton } from "../../actions/studio-button";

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

const coverHeights = { desktop: "h-[354px]", mobile: "h-[220px]", tablet: "h-[296px]" } as const;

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
  const stacked = viewport !== "desktop";
  const darkScrim = viewport === "desktop";
  const initials = name
    .trim()
    .split(/\s+/)
    .map((word) => word.charAt(0))
    .slice(0, 2)
    .join("")
    .toUpperCase();

  return (
    <div
      className={cn("bg-card", className)}
      data-slot="cover"
      data-viewer={viewer}
      data-viewport={viewport}
      {...props}
    >
      <div className={cn("relative overflow-hidden rounded-xl bg-muted", coverHeights[viewport])}>
        {coverSrc ? (
          // biome-ignore lint/performance/noImgElement: caller-supplied cover of unknown size; the browser loads it directly.
          <img alt="" className="absolute inset-0 size-full object-cover" src={coverSrc} />
        ) : (
          <div className="absolute inset-0 bg-linear-to-br from-primary/40 to-muted" />
        )}
        <div
          aria-hidden="true"
          className={cn("absolute inset-0", darkScrim ? "bg-gray-900/55" : "bg-gray-900/15")}
        />
        {viewer === "owner" && onChangeCover && (
          <StudioButton
            className="absolute top-(--spacing-md) right-(--spacing-md)"
            onClick={onChangeCover}
            size="sm"
            startIcon={<Upload />}
            variant="outline"
          >
            {changeCoverLabel}
          </StudioButton>
        )}
      </div>
      <div
        className={cn(
          "relative flex px-(--spacing-lg)",
          stacked ? "-mt-12 flex-col gap-(--spacing-sm)" : "-mt-17 items-start gap-(--spacing-lg)",
        )}
      >
        <span
          aria-hidden={avatarSrc ? undefined : "true"}
          className={cn(
            "grid shrink-0 place-items-center overflow-hidden rounded-full border-4 border-card bg-muted font-semibold text-muted-foreground",
            stacked ? "size-24" : "size-34",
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
            "flex items-center gap-(--spacing-md)",
            stacked ? "flex-wrap" : "self-start pt-1",
          )}
        >
          <h1
            className={cn(
              "font-semibold tracking-tight",
              stacked ? "text-2xl text-foreground" : "text-[34px] leading-[39px] text-white",
            )}
          >
            {name}
          </h1>
          {actions}
        </div>
      </div>
    </div>
  );
}
