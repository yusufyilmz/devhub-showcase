import type { ComponentProps, ReactNode } from "react";

import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "cn";

const galleryItemVariants = cva("group relative flex min-w-0 flex-col gap-(--spacing-sm)", {
  defaultVariants: { size: "tile" },
  variants: {
    size: {
      feature: "md:col-span-2 md:row-span-2",
      phone: "",
      tile: "",
      wide: "md:col-span-2",
    },
  },
});

const galleryMediaVariants = cva(
  "relative overflow-hidden rounded-xl border border-border bg-muted transition-transform duration-150 group-hover:-translate-y-0.5 group-focus-within:ring-2 group-focus-within:ring-ring",
  {
    defaultVariants: { size: "tile" },
    variants: {
      size: {
        feature: "aspect-[4/3] md:aspect-auto md:h-full",
        phone: "aspect-[335/273]",
        tile: "aspect-square",
        wide: "aspect-[488/370]",
      },
    },
  },
);

export type GalleryItemProps = Omit<ComponentProps<"figure">, "title"> &
  VariantProps<typeof galleryItemVariants> & {
    /** Media shown in the frame: an image, video or preview. */
    children?: ReactNode;
    /** Position in the gallery, such as "01 / 04". */
    index?: string;
    /** Makes the whole item a link. */
    href?: string;
    title: ReactNode;
  };

/** One item in a Gallery, with a media frame and a caption. */
export function GalleryItem({
  children,
  className,
  href,
  index,
  size,
  title,
  ...props
}: GalleryItemProps) {
  const media = (
    <div className={galleryMediaVariants({ size })} data-slot="gallery-item-media">
      {children}
    </div>
  );
  const caption = (
    <figcaption className="flex items-baseline gap-(--spacing-sm) text-sm text-foreground">
      {index ? <span className="font-mono text-xs text-muted-foreground">{index}</span> : null}
      <span className="font-medium">{title}</span>
    </figcaption>
  );

  return (
    <figure
      className={cn(galleryItemVariants({ size }), className)}
      data-size={size ?? "tile"}
      data-slot="gallery-item"
      {...props}
    >
      {href ? (
        <a
          className="flex flex-col gap-(--spacing-sm) rounded-xl outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
          href={href}
        >
          {media}
          {caption}
        </a>
      ) : (
        <>
          {media}
          {caption}
        </>
      )}
    </figure>
  );
}
