import type { ComponentProps, ReactNode } from "react";

import { cva, type VariantProps } from "class-variance-authority";
import { ArrowUpRight } from "lucide-react";

import { cn } from "@shared/theme/cn";

const galleryItemVariants = cva(
  "group relative flex min-w-0 flex-col rounded-2xl before:pointer-events-none before:absolute before:inset-0 before:z-10 before:rounded-[inherit] before:inset-ring before:inset-ring-border bg-card text-card-foreground shadow-lg",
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
      feature: "aspect-[736/562] grow",
      phone: "aspect-[335/202]",
      tile: "aspect-[232/168]",
      wide: "aspect-[488/299]",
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
          "hover:before:inset-ring-primary focus-within:before:inset-ring-3 focus-within:before:inset-ring-primary motion-safe:before:transition-shadow before:motion-duration-fast",
        className,
      )}
      data-size={size ?? "tile"}
      data-slot="gallery-item"
      {...props}
    >
      <div className={galleryMediaVariants({ size })} data-slot="gallery-item-media">
        {children}
      </div>
      <figcaption className="flex items-center justify-between gap-sm px-md py-sm">
        <div className="grid min-w-0 gap-xs wrap-anywhere">
          <Title className="text-xl leading-[1.3] font-semibold tracking-tight">
            {href ? (
              <a
                className="outline-none after:absolute after:inset-0 after:rounded-2xl focus-visible:forced-colors:outline-2"
                href={href}
              >
                {title}
              </a>
            ) : (
              title
            )}
          </Title>
          {index ? (
            <span className="font-mono text-xs leading-[1.4] text-muted-foreground">{index}</span>
          ) : null}
        </div>
        {href ? (
          <span
            aria-hidden="true"
            className="grid size-11 shrink-0 place-items-center rounded-full bg-muted text-foreground group-hover:bg-primary group-hover:text-primary-foreground group-focus-within:bg-primary group-focus-within:text-primary-foreground motion-safe:transition-colors motion-duration-fast"
          >
            <ArrowUpRight className="size-4" />
          </span>
        ) : null}
      </figcaption>
    </figure>
  );
}
