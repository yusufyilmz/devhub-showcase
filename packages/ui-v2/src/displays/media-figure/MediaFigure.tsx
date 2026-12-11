import type { ComponentProps, ReactNode } from "react";

import { cn } from "cn";

export type MediaFigureProps = Omit<ComponentProps<"figure">, "children"> & {
  /** The media itself, such as a WorkMedia, ItemMedia or VideoPlayer. */
  children: ReactNode;
  /** Caption under the media. Omit to hide it. */
  caption?: string;
};

/** Wraps any media with an optional caption. It adds no media behaviour of its own. */
export function MediaFigure({ children, caption, className, ...props }: MediaFigureProps) {
  return (
    <figure
      className={cn("grid min-w-0 gap-(--spacing-sm) rounded-2xl shadow-sm", className)}
      data-slot="media-figure"
      {...props}
    >
      {children}
      {caption && <figcaption className="text-base text-muted-foreground">{caption}</figcaption>}
    </figure>
  );
}
