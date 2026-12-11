import { Children, type ComponentProps, type ReactNode } from "react";

import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "cn";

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
      grid: "grid grid-cols-1 gap-(--spacing-md) sm:grid-cols-2 lg:grid-cols-4",
      mosaic: "grid grid-cols-1 gap-(--spacing-md) auto-rows-[minmax(200px,auto)] md:grid-cols-4",
      stack: "flex flex-col gap-(--spacing-xl)",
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
        className={className}
        data-layout="carousel"
        data-slot="gallery"
        opts={{ align: "start" }}
        {...props}
      >
        <CarouselContent>
          {Children.map(children, (child) => (
            <CarouselItem className="basis-[85%] sm:basis-[45%] lg:basis-[30%]">
              {child}
            </CarouselItem>
          ))}
        </CarouselContent>
        <div className="flex items-center justify-center gap-(--spacing-md)">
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
