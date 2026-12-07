/* biome-ignore-all lint/a11y/useSemanticElements: shadcn carousel slide keeps role=group as the carousel item contract */
"use client";

import * as React from "react";

import { cn } from "cn";
import useEmblaCarousel, { type UseEmblaCarouselType } from "embla-carousel-react";
import { ArrowLeft, ArrowRight } from "lucide-react";

import { Button } from "../actions/button";

type CarouselApi = UseEmblaCarouselType[1];
type UseCarouselParameters = Parameters<typeof useEmblaCarousel>;
type CarouselOptions = UseCarouselParameters[0];
type CarouselPlugin = UseCarouselParameters[1];

type CarouselProps = {
  opts?: CarouselOptions;
  plugins?: CarouselPlugin;
  orientation?: "horizontal" | "vertical";
  setApi?: (api: CarouselApi) => void;
};

type CarouselContextProps = {
  carouselRef: ReturnType<typeof useEmblaCarousel>[0];
  api: ReturnType<typeof useEmblaCarousel>[1];
  scrollPrev: () => void;
  scrollNext: () => void;
  canScrollPrev: boolean;
  canScrollNext: boolean;
} & CarouselProps;

type CarouselControlProps = React.ComponentProps<typeof Button> & {
  placement?: "floating" | "inline";
};

const CarouselContext = React.createContext<CarouselContextProps | null>(null);

function useCarousel() {
  const context = React.useContext(CarouselContext);

  if (!context) {
    throw new Error("useCarousel must be used within a <Carousel />");
  }

  return context;
}

function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function Carousel({
  orientation = "horizontal",
  opts,
  setApi,
  plugins,
  className,
  children,
  ...props
}: React.ComponentProps<"div"> & CarouselProps) {
  const [carouselRef, api] = useEmblaCarousel(
    {
      ...opts,
      axis: orientation === "horizontal" ? "x" : "y",
    },
    plugins,
  );
  const [canScrollPrev, setCanScrollPrev] = React.useState(false);
  const [canScrollNext, setCanScrollNext] = React.useState(false);

  const onSelect = React.useCallback((api: CarouselApi) => {
    if (!api) return;
    setCanScrollPrev(api.canScrollPrev());
    setCanScrollNext(api.canScrollNext());
  }, []);

  const scrollPrev = React.useCallback(() => {
    api?.scrollPrev(prefersReducedMotion());
  }, [api]);

  const scrollNext = React.useCallback(() => {
    api?.scrollNext(prefersReducedMotion());
  }, [api]);

  const handleKeyDown = React.useCallback(
    (event: React.KeyboardEvent<HTMLElement>) => {
      // Let form fields keep their own arrow-key behaviour (caret, select, etc.).
      if (
        event.defaultPrevented ||
        (event.target instanceof Element &&
          event.target.closest("input, select, textarea, [contenteditable]"))
      )
        return;

      if (event.key === "ArrowLeft") {
        event.preventDefault();
        scrollPrev();
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        scrollNext();
      }
    },
    [scrollPrev, scrollNext],
  );

  React.useEffect(() => {
    if (!api || !setApi) return;
    setApi(api);
  }, [api, setApi]);

  React.useEffect(() => {
    if (!api) return;
    onSelect(api);
    api.on("reInit", onSelect);
    api.on("select", onSelect);

    return () => {
      api.off("select", onSelect).off("reInit", onSelect);
    };
  }, [api, onSelect]);

  return (
    <CarouselContext.Provider
      value={{
        api: api,
        canScrollNext,
        canScrollPrev,
        carouselRef,
        opts,
        orientation: orientation || (opts?.axis === "y" ? "vertical" : "horizontal"),
        scrollNext,
        scrollPrev,
      }}
    >
      <div
        aria-roledescription="carousel"
        className={cn("relative", className)}
        data-slot="carousel"
        onKeyDownCapture={handleKeyDown}
        role="region"
        {...props}
      >
        {children}
      </div>
    </CarouselContext.Provider>
  );
}

/**
 * Maps a horizontal trackpad / shift-wheel gesture to one slide per gesture.
 * The 140ms reset window stops a single swipe from skipping several slides.
 */
function enableHorizontalWheel(
  node: HTMLDivElement,
  api: NonNullable<CarouselApi>,
  direction: number,
  scrollNext: () => void,
  scrollPrev: () => void,
) {
  let reset: ReturnType<typeof setTimeout> | undefined;

  function onWheel(event: WheelEvent) {
    if (event.ctrlKey || Math.abs(event.deltaX) <= Math.abs(event.deltaY)) return;
    const next = event.deltaX * direction > 0;
    const canScroll = next ? api.canScrollNext() : api.canScrollPrev();
    const gestureInProgress = reset !== undefined;
    if (!gestureInProgress && !canScroll) return;

    event.preventDefault();
    clearTimeout(reset);
    reset = setTimeout(() => {
      reset = undefined;
    }, 140);
    if (gestureInProgress) return;
    (next ? scrollNext : scrollPrev)();
  }

  node.addEventListener("wheel", onWheel, { passive: false });
  return () => {
    clearTimeout(reset);
    node.removeEventListener("wheel", onWheel);
  };
}

function CarouselContent({ className, ...props }: React.ComponentProps<"div">) {
  const { api, carouselRef, orientation, opts, scrollNext, scrollPrev } = useCarousel();
  const direction = opts?.direction === "rtl" ? -1 : 1;
  const viewport = React.useRef<HTMLDivElement | null>(null);
  const attachViewport = React.useCallback(
    (node: HTMLDivElement | null) => {
      viewport.current = node;
      carouselRef(node);
    },
    [carouselRef],
  );

  React.useEffect(() => {
    const node = viewport.current;
    if (!node || !api || orientation !== "horizontal") return;
    return enableHorizontalWheel(node, api, direction, scrollNext, scrollPrev);
  }, [api, direction, orientation, scrollNext, scrollPrev]);

  return (
    <div
      className={cn(
        "overflow-hidden [--pattern-ink:color-mix(in_srgb,currentColor_12%,transparent)]",
        orientation === "horizontal" ? "touch-pan-y" : "touch-pan-x",
      )}
      data-slot="carousel-content"
      ref={attachViewport}
    >
      <div
        className={cn("flex", orientation === "horizontal" ? "-ml-4" : "-mt-4 flex-col", className)}
        {...props}
      />
    </div>
  );
}

function CarouselItem({ className, ...props }: React.ComponentProps<"div">) {
  const { orientation } = useCarousel();

  return (
    <div
      aria-roledescription="slide"
      className={cn(
        "min-w-0 shrink-0 grow-0 basis-full",
        orientation === "horizontal" ? "pl-4" : "pt-4",
        className,
      )}
      data-slot="carousel-item"
      role="group"
      {...props}
    />
  );
}

function CarouselPrevious({
  className,
  variant = "outline",
  size = "icon",
  placement = "floating",
  ...props
}: CarouselControlProps) {
  const { orientation, scrollPrev, canScrollPrev } = useCarousel();

  return (
    <Button
      className={cn(
        "size-8 rounded-full",
        placement === "floating" &&
          cn(
            "absolute",
            orientation === "horizontal"
              ? "top-1/2 -left-12 -translate-y-1/2"
              : "-top-12 left-1/2 -translate-x-1/2 rotate-90",
          ),
        className,
      )}
      data-slot="carousel-previous"
      disabled={!canScrollPrev}
      onClick={scrollPrev}
      size={size}
      variant={variant}
      {...props}
    >
      <ArrowLeft />
      <span className="sr-only">Previous slide</span>
    </Button>
  );
}

function CarouselNext({
  className,
  variant = "outline",
  size = "icon",
  placement = "floating",
  ...props
}: CarouselControlProps) {
  const { orientation, scrollNext, canScrollNext } = useCarousel();

  return (
    <Button
      className={cn(
        "size-8 rounded-full",
        placement === "floating" &&
          cn(
            "absolute",
            orientation === "horizontal"
              ? "top-1/2 -right-12 -translate-y-1/2"
              : "-bottom-12 left-1/2 -translate-x-1/2 rotate-90",
          ),
        className,
      )}
      data-slot="carousel-next"
      disabled={!canScrollNext}
      onClick={scrollNext}
      size={size}
      variant={variant}
      {...props}
    >
      <ArrowRight />
      <span className="sr-only">Next slide</span>
    </Button>
  );
}

export {
  Carousel,
  type CarouselApi,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
};
