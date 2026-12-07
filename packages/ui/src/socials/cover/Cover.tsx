"use client";

import type { ReactNode } from "react";

import { cn } from "cn";
import { Upload } from "lucide-react";

import { Button } from "../../actions/button";
import { Avatar, AvatarFallback, AvatarImage } from "../../core/avatar";

export type CoverProps = {
  actions?: ReactNode;
  avatarSrc?: string;
  className?: string;
  coverSrc?: string;
  name: string;
  onChangeCover?: () => void;
  role?: "owner" | "visitor";
  viewport?: "desktop" | "tablet" | "mobile";
};

/** Profile cover: media with a contrast scrim, overlapping avatar and name, owner-only change action. */
export function Cover({
  actions,
  avatarSrc,
  className,
  coverSrc,
  name,
  onChangeCover,
  role = "visitor",
  viewport = "desktop",
}: CoverProps) {
  const mobile = viewport === "mobile";
  return (
    <div
      className={cn("bg-card", className)}
      data-role={role}
      data-slot="social-cover"
      data-viewport={viewport}
    >
      <div
        className={cn(
          "relative overflow-hidden rounded-xl bg-muted",
          mobile ? "h-40" : "h-[354px]",
        )}
      >
        {coverSrc ? (
          // biome-ignore lint/performance/noImgElement: user-supplied media of unknown size
          <img alt="" className="absolute inset-0 size-full object-cover" src={coverSrc} />
        ) : (
          <div className="absolute inset-0 bg-linear-to-br from-primary/40 to-muted" />
        )}
        {/* Fixed dark scrim keeps the light name legible over any media. */}
        <div className="absolute inset-0 bg-black/55" />
        {role === "owner" && onChangeCover ? (
          <Button
            className="absolute top-4 right-4"
            onClick={onChangeCover}
            size="sm"
            variant="secondary"
          >
            <Upload /> Change cover
          </Button>
        ) : null}
      </div>
      <div
        className={cn(
          "relative flex px-(--spacing-lg)",
          mobile ? "-mt-12 flex-col gap-(--spacing-s)" : "-mt-17 items-start gap-(--spacing-lg)",
        )}
      >
        <Avatar className={cn("shrink-0 border-4 border-card", mobile ? "size-24" : "size-34")}>
          {avatarSrc ? <AvatarImage alt={name} src={avatarSrc} /> : null}
          <AvatarFallback>{name.slice(0, 2).toUpperCase()}</AvatarFallback>
        </Avatar>
        <div
          className={cn("flex items-center gap-(--spacing-md)", mobile ? "" : "-mt-0.5 self-start")}
        >
          <h1
            className={cn(
              "font-semibold tracking-tight",
              mobile ? "text-2xl text-foreground" : "pt-1 text-[34px] leading-[39px] text-white",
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
