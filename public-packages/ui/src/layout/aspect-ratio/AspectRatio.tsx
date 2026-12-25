import type { ReactNode } from "react";

import { cn } from "../../styles/cn";

export type AspectRatioValue = "16:9" | "4:3" | "1:1";

export interface AspectRatioProps {
  children?: ReactNode;
  className?: string;
  ratio?: AspectRatioValue;
}

const ratioClasses = {
  "1:1": "aspect-square",
  "4:3": "aspect-[4/3]",
  "16:9": "aspect-video",
} satisfies Record<AspectRatioValue, string>;

/** Hold media or previews at a fixed 16:9, 4:3 or square ratio. */
export function AspectRatio({ children, className, ratio = "16:9" }: AspectRatioProps) {
  return (
    <div
      className={cn(
        "relative w-full overflow-hidden rounded-lg border border-border bg-muted",
        ratioClasses[ratio],
        className,
      )}
      data-ratio={ratio}
    >
      {children && <div className="absolute inset-0 size-full">{children}</div>}
    </div>
  );
}
