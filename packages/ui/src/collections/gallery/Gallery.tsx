import { Children, type ComponentProps, type ReactNode } from "react";

import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@shared/theme/cn";

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  CarouselStatus,
} from "../carousel/Carousel";

const galleryVariants = cva("", {
  defaultVariants: { layout: "grid" },
  variants: {
    layout: {
      carousel: "",
      grid: "grid grid-cols-1 gap-lg sm:grid-cols-2 lg:grid-cols-4 [&_[data-slot=gallery-item-media]]:aspect-[3/2]",
      mosaic:
        "grid grid-cols-1 gap-lg auto-rows-[minmax(200px,auto)] md:grid-cols-[89fr_89fr_74fr_74fr] [&_[data-size=tile]_[data-slot=gallery-item-media]]:aspect-[296/168] [&_[data-size=wide]_[data-slot=gallery-item-media]]:aspect-[616/299]",
      stack: "flex flex-col gap-lg [&_[data-slot=gallery-item-media]]:aspect-[327/202]",
    },
  },
});

export type GalleryProps = ComponentProps<"div"> &
  VariantProps<typeof galleryVariants> & {
    /** Accessible name for the carousel layout. */
    label?: string;
    children?: ReactNode;
  };

/** Lays out GalleryItem children as a grid, a mosaic, a carousel or a stack. */
export function Gallery({
  children,
  className,
  label = "Gallery",
  layout,
  ...props
}: GalleryProps) {
  if (layout === "carousel") {
    return (
      <Carousel
        aria-label={label}
        className={cn("gap-lg", className)}
        data-layout="carousel"
        data-slot="gallery"
        opts={{ align: "start" }}
        {...props}
      >
        <CarouselContent className="-ml-(--spacing-lg)">
          {Children.map(children, (child) => (
            <CarouselItem className="basis-[85%] sm:basis-[45%] lg:basis-[21.5rem] pl-(--spacing-lg) [&_[data-slot=gallery-item-media]]:aspect-[320/168] [&>[data-slot=gallery-item]]:shadow-md">
              {child}
            </CarouselItem>
          ))}
        </CarouselContent>
        <div className="flex items-center justify-center gap-sm">
          <CarouselPrevious />
          <CarouselStatus />
          <CarouselNext />
        </div>
      </Carousel>
    );
  }

  return (
    <div
      className={cn(galleryVariants({ layout }), className)}
      data-layout={layout ?? "grid"}
      data-slot="gallery"
      {...props}
    >
      {children}
    </div>
  );
}
