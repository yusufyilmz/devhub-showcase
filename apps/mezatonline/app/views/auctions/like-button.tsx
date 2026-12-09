"use client";

import { useState } from "react";

import { Button } from "@shared/ui/button";
import { cn } from "cn";
import { Heart } from "lucide-react";

export function AuctionLikeButton({
  className,
  label,
  pressedLabel,
}: {
  className?: string;
  label: string;
  pressedLabel: string;
}) {
  const [liked, setLiked] = useState(false);

  return (
    <Button
      aria-label={liked ? pressedLabel : label}
      aria-pressed={liked}
      className={cn(
        "grid size-9 place-items-center rounded-full border border-border/70 bg-card/90 text-foreground shadow-sm backdrop-blur-sm transition-[color,background-color] duration-theme ease-theme hover:border-primary/40 hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
        className,
      )}
      onClick={(event) => {
        event.preventDefault();
        event.stopPropagation();
        setLiked((current) => !current);
      }}
      type="button"
      unstyled
    >
      <Heart aria-hidden="true" className={cn("size-4", liked && "fill-primary text-primary")} />
    </Button>
  );
}
