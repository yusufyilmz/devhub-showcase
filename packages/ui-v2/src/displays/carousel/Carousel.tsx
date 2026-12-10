// biome-ignore-all lint/a11y/useSemanticElements: a carousel slide keeps role="group", the shared carousel contract.
"use client";

import {
  type ComponentProps,
  createContext,
  type KeyboardEvent,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";

import { cn } from "cn";
import useEmblaCarousel, { type UseEmblaCarouselType } from "embla-carousel-react";
import { ArrowLeft, ArrowRight } from "lucide-react";

import { IconButton } from "../../actions/icon-button";
import { useMotionPreference } from "../../motion/useMotionPreference";

type CarouselApi = UseEmblaCarouselType[1];
type UseCarouselParameters = Parameters<typeof useEmblaCarousel>;
type CarouselOptions = UseCarouselParameters[0];
type CarouselPlugin = UseCarouselParameters[1];

export type CarouselProps = ComponentProps<"div"> & {
  opts?: CarouselOptions;
  orientation?: "horizontal" | "vertical";
  plugins?: CarouselPlugin;
  setApi?: (api: CarouselApi) => void;
};

type CarouselContextValue = {
  api: CarouselApi;
  canScrollNext: boolean;
  canScrollPrev: boolean;
  carouselRef: UseEmblaCarouselType[0];
  orientation: "horizontal" | "vertical";
  scrollNext: () => void;
  scrollPrev: () => void;
  scrollTo: (index: number) => void;
  selectedIndex: number;
  slideCount: number;
};

const CarouselContext = createContext<CarouselContextValue | null>(null);

function useCarousel() {
  const context = useContext(CarouselContext);
  if (!context) {
    throw new Error("Carousel parts must be used within <Carousel>.");
  }
  return context;
}

/** A horizontal or vertical slide region. Use the controls and status parts inside it. */
export function Carousel({
  children,
  className,
  opts,
  orientation = "horizontal",
  plugins,
  setApi,
  onKeyDown,
  ...props
}: CarouselProps) {
  const [carouselRef, api] = useEmblaCarousel(
    { ...opts, axis: orientation === "horizontal" ? "x" : "y" },
    plugins,
  );
  const { transitions } = useMotionPreference();
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [slideCount, setSlideCount] = useState(0);

  const syncState = useCallback((emblaApi: CarouselApi) => {
    if (!emblaApi) return;
    setCanScrollPrev(emblaApi.canScrollPrev());
    setCanScrollNext(emblaApi.canScrollNext());
    setSelectedIndex(emblaApi.selectedScrollSnap());
    setSlideCount(emblaApi.scrollSnapList().length);
  }, []);

  const scrollPrev = useCallback(() => {
    api?.scrollPrev(!transitions);
  }, [api, transitions]);

  const scrollNext = useCallback(() => {
    api?.scrollNext(!transitions);
  }, [api, transitions]);

  const scrollTo = (index: number) => api?.scrollTo(index, !transitions);

  useEffect(() => {
    if (api && setApi) setApi(api);
  }, [api, setApi]);

  useEffect(() => {
    if (!api) return;
    syncState(api);
    api.on("reInit", syncState);
    api.on("select", syncState);
    return () => {
      api.off("select", syncState).off("reInit", syncState);
    };
  }, [api, syncState]);

  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    onKeyDown?.(event);
    if (event.defaultPrevented) return;
    // Form fields keep their own arrow-key behaviour.
    if (event.target instanceof Element && event.target.closest("input, select, textarea")) return;
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      scrollPrev();
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      scrollNext();
    }
  }

  return (
    <CarouselContext.Provider
      value={{
        api,
        canScrollNext,
        canScrollPrev,
        carouselRef,
        orientation,
        scrollNext,
        scrollPrev,
        scrollTo,
        selectedIndex,
        slideCount,
      }}
    >
      <div
        aria-roledescription="carousel"
        className={cn("relative flex flex-col gap-(--spacing-md)", className)}
        data-orientation={orientation}
        data-slot="carousel"
        onKeyDown={handleKeyDown}
        role="region"
        {...props}
      >
        {children}
      </div>
    </CarouselContext.Provider>
  );
}

/** The viewport that clips and drags the slides. */
export function CarouselContent({ className, ...props }: ComponentProps<"div">) {
  const { carouselRef, orientation } = useCarousel();

  return (
    <div className="overflow-hidden" data-slot="carousel-content" ref={carouselRef}>
      <div
        className={cn(
          "flex",
          orientation === "horizontal"
            ? "-ml-(--spacing-md) touch-pan-y"
            : "-mt-(--spacing-md) flex-col touch-pan-x",
          className,
        )}
        {...props}
      />
    </div>
  );
}

/** One slide. Each slide is a labelled group inside the carousel. */
export function CarouselItem({ className, ...props }: ComponentProps<"div">) {
  const { orientation } = useCarousel();

  return (
    <div
      aria-roledescription="slide"
      className={cn(
        "min-w-0 shrink-0 grow-0 basis-full",
        orientation === "horizontal" ? "pl-(--spacing-md)" : "pt-(--spacing-md)",
        className,
      )}
      data-slot="carousel-item"
      role="group"
      {...props}
    />
  );
}

export function CarouselPrevious({
  className,
  ...props
}: Omit<ComponentProps<typeof IconButton>, "aria-label" | "children">) {
  const { canScrollPrev, scrollPrev } = useCarousel();

  return (
    <IconButton
      aria-label="Previous slide"
      className={className}
      data-slot="carousel-previous"
      disabled={!canScrollPrev}
      onClick={scrollPrev}
      size="sm"
      variant="outline"
      {...props}
    >
      <ArrowLeft />
    </IconButton>
  );
}

export function CarouselNext({
  className,
  ...props
}: Omit<ComponentProps<typeof IconButton>, "aria-label" | "children">) {
  const { canScrollNext, scrollNext } = useCarousel();

  return (
    <IconButton
      aria-label="Next slide"
      className={className}
      data-slot="carousel-next"
      disabled={!canScrollNext}
      onClick={scrollNext}
      size="sm"
      variant="outline"
      {...props}
    >
      <ArrowRight />
    </IconButton>
  );
}

/** Shows "current / total" and one indicator per slide. */
export function CarouselStatus({ className, ...props }: ComponentProps<"div">) {
  const { api, scrollTo, selectedIndex, slideCount } = useCarousel();

  return (
    <div
      className={cn("flex items-center gap-(--spacing-sm)", className)}
      data-slot="carousel-status"
      {...props}
    >
      <span
        className="order-last whitespace-nowrap font-mono text-xs text-muted-foreground"
        role="status"
      >
        {slideCount > 0 ? `${selectedIndex + 1} / ${slideCount}` : "0 / 0"}
      </span>
      <div className="flex flex-wrap items-center gap-1">
        {(api?.scrollSnapList() ?? []).map((snap, index) => (
          <button
            aria-current={index === selectedIndex ? "true" : undefined}
            aria-label={`Go to slide ${index + 1}`}
            className={cn(
              "grid min-h-6 min-w-3 cursor-pointer place-items-center rounded-sm outline-none transition-[width] motion-duration-fast focus-visible:outline-2 focus-visible:outline-ring",
              index === selectedIndex
                ? "w-8 text-primary"
                : "w-3 text-border hover:text-muted-foreground",
            )}
            key={snap}
            onClick={() => scrollTo(index)}
            type="button"
          >
            <span aria-hidden="true" className="h-1 w-full rounded-full bg-current" />
          </button>
        ))}
      </div>
    </div>
  );
}
