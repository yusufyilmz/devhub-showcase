import type { ComponentProps, ReactNode } from "react";

import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "cn";
import { ArrowUpRight } from "lucide-react";

const galleryItemVariants = cva(
  "group relative flex min-w-0 flex-col rounded-xl border border-border bg-card text-card-foreground shadow-lg",
  {
    defaultVariants: { size: "tile" },
    variants: {
      size: {
        feature: "md:col-span-2 md:row-span-2",
        phone: "",
        tile: "",
        wide: "md:col-span-2",
      },
    },
  },
);

const galleryMediaVariants = cva("relative min-h-0 overflow-hidden rounded-t-[inherit] bg-muted", {
  defaultVariants: { size: "tile" },
  variants: {
    size: {
      feature: "aspect-[4/3] grow",
      phone: "aspect-[335/273]",
      tile: "aspect-[4/3]",
      wide: "aspect-[488/370]",
    },
  },
});

export type GalleryItemProps = Omit<ComponentProps<"figure">, "title"> &
  VariantProps<typeof galleryItemVariants> & {
    /** Media shown in the frame: an image, video or preview. */
    children?: ReactNode;
    /** Position in the gallery, such as "01 / 04". */
    index?: string;
    /** Makes the whole item a link. */
    href?: string;
    title: ReactNode;
    /** Semantic heading for a standalone slide or work card. */
    titleAs?: "span" | "h3";
  };

/** One item in a Gallery, with a media frame and a caption. */
export function GalleryItem({
  children,
  className,
  href,
  index,
  size,
  title,
  titleAs: Title = "span",
  ...props
}: GalleryItemProps) {
  return (
    <figure
      className={cn(
        galleryItemVariants({ size }),
        href &&
          "hover:border-primary/60 focus-within:outline-2 focus-within:outline-primary motion-safe:transition-colors motion-safe:duration-150",
        className,
      )}
      data-size={size ?? "tile"}
      data-slot="gallery-item"
      {...props}
    >
      <div className={galleryMediaVariants({ size })} data-slot="gallery-item-media">
        {children}
      </div>
      <figcaption className="flex items-center justify-between gap-(--spacing-sm) px-(--spacing-sm) py-(--spacing-xs) text-sm">
        <div className="grid gap-0.5">
          <Title className="font-medium">
            {href ? (
              <a className="outline-none after:absolute after:inset-0 after:rounded-xl" href={href}>
                {title}
              </a>
            ) : (
              title
            )}
          </Title>
          {index ? <span className="font-mono text-xs text-muted-foreground">{index}</span> : null}
        </div>
        {href ? (
          <span
            aria-hidden="true"
            className="grid size-8 shrink-0 place-items-center rounded-full bg-muted text-foreground group-hover:bg-primary group-hover:text-primary-foreground group-focus-within:bg-primary group-focus-within:text-primary-foreground motion-safe:transition-colors motion-safe:duration-150"
          >
            <ArrowUpRight className="size-4" />
          </span>
        ) : null}
      </figcaption>
    </figure>
  );
}
