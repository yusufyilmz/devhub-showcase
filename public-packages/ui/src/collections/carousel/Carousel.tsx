// biome-ignore-all lint/a11y/useSemanticElements: a carousel slide keeps role="group", the shared carousel contract.
"use client";

import {
  type ComponentProps,
  createContext,
  type FocusEvent,
  type KeyboardEvent,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";

import AutoScroll from "embla-carousel-auto-scroll";
import useEmblaCarousel, { type UseEmblaCarouselType } from "embla-carousel-react";
import { ArrowLeft, ArrowRight, Pause, Play } from "lucide-react";

import { Button } from "../../actions/button";
import { ProgressSegment } from "../../feedback/progress/Progress";
import { useRootAttribute } from "../../hooks/useRootAttribute";
import { useMotionPreference } from "../../motion/useMotionPreference";
import { cn } from "../../styles/cn";

export type CarouselApi = UseEmblaCarouselType[1];
type UseCarouselParameters = Parameters<typeof useEmblaCarousel>;
type CarouselOptions = UseCarouselParameters[0];
type CarouselPlugin = UseCarouselParameters[1];

/** Time between slides when `autoplay` is just `true`. */
export const defaultAutoplayInterval = 5000;
/** How far a gliding carousel moves in each frame, in pixels. */
const glideSpeed = 0.8;

export type CarouselProps = ComponentProps<"div"> & {
  /**
   * Slides on its own: `true` waits 5 seconds between slides, a number sets the wait in
   * milliseconds. It pauses on hover and keyboard focus, loops back to the first slide, and
   * stays still when the theme or device asks for reduced motion.
   *
   * `"glide"` scrolls without stopping, in a loop, like a marquee. It needs enough slides to loop,
   * and also stays still when continuous effects are turned off.
   */
  autoplay?: boolean | number | "glide";
  opts?: CarouselOptions;
  orientation?: "horizontal" | "vertical";
  plugins?: CarouselPlugin;
  setApi?: (api: CarouselApi) => void;
};

type CarouselContextValue = {
  api: CarouselApi;
  /** Whether the carousel can slide on its own, and whether the user has paused it. */
  autoplay: { enabled: boolean; paused: boolean; playing: boolean; toggle: () => void };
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
  autoplay = false,
  children,
  className,
  opts,
  orientation = "horizontal",
  plugins,
  setApi,
  onBlur,
  onFocus,
  onKeyDown,
  onMouseEnter,
  onMouseLeave,
  ...props
}: CarouselProps) {
  const glide = autoplay === "glide";
  // The effect below starts and stops the glide, so the plugin does neither by itself.
  const [glidePlugin] = useState(() =>
    AutoScroll({
      playOnInit: false,
      speed: glideSpeed,
      stopOnFocusIn: false,
      stopOnInteraction: false,
      stopOnMouseEnter: false,
    }),
  );
  const [carouselRef, api] = useEmblaCarousel(
    { ...opts, axis: orientation === "horizontal" ? "x" : "y", ...(glide && { loop: true }) },
    glide ? [...(plugins ?? []), glidePlugin] : plugins,
  );
  const { decorative, transitions } = useMotionPreference();
  const effectsAllowed = useRootAttribute("data-effect-allow-motion") !== "0";
  const loopsAllowed = useRootAttribute("data-effect-allow-continuous") !== "0";
  // Embla turns looping off when the slides cannot fill the view twice.
  const [loops, setLoops] = useState(false);
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [slideCount, setSlideCount] = useState(0);
  const [userPaused, setUserPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const interval =
    autoplay === true ? defaultAutoplayInterval : typeof autoplay === "number" ? autoplay : 0;
  const enabled = glide
    ? loops && transitions && decorative && effectsAllowed && loopsAllowed
    : interval > 0 && transitions;
  const playing = enabled && !userPaused && !hovered && !focused;

  const syncState = useCallback((emblaApi: CarouselApi) => {
    if (!emblaApi) return;
    setCanScrollPrev(emblaApi.canScrollPrev());
    setCanScrollNext(emblaApi.canScrollNext());
    setSelectedIndex(emblaApi.selectedScrollSnap());
    setSlideCount(emblaApi.scrollSnapList().length);
    setLoops(emblaApi.internalEngine().options.loop);
  }, []);

  /** A glide overrides a scroll, so it rests while the slides move. */
  const rest = useCallback(() => api?.plugins().autoScroll?.reset(), [api]);

  const scrollPrev = useCallback(() => {
    rest();
    api?.scrollPrev(!transitions);
  }, [api, rest, transitions]);

  const scrollNext = useCallback(() => {
    rest();
    api?.scrollNext(!transitions);
  }, [api, rest, transitions]);

  const scrollTo = (index: number) => {
    rest();
    api?.scrollTo(index, !transitions);
  };

  // One timer per slide, so choosing a slide by hand restarts the wait.
  // biome-ignore lint/correctness/useExhaustiveDependencies: selectedIndex restarts the timer.
  useEffect(() => {
    if (!api || !playing || glide) return;
    const timer = setTimeout(() => {
      if (api.canScrollNext()) api.scrollNext();
      else api.scrollTo(0);
    }, interval);
    return () => clearTimeout(timer);
  }, [api, glide, interval, playing, selectedIndex]);

  useEffect(() => {
    if (!api || !glide) return;
    const apply = () => {
      const scroller = api.plugins().autoScroll;
      if (playing) scroller?.play();
      else scroller?.stop();
    };
    // A drag restarts the glide by itself. Stop it once it has started.
    const hold = () => {
      if (!playing) queueMicrotask(() => api.plugins().autoScroll?.stop());
    };
    apply();
    api.on("reInit", apply);
    api.on("autoScroll:play", hold);
    return () => {
      api.off("reInit", apply);
      api.off("autoScroll:play", hold);
    };
  }, [api, glide, playing]);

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
    if (
      event.target instanceof Element &&
      event.target.closest(
        "input, select, textarea, [contenteditable=true], [role=tablist], [role=slider], [role=radiogroup]",
      )
    )
      return;
    const vertical = orientation === "vertical";
    if (event.key === (vertical ? "ArrowUp" : "ArrowLeft")) {
      event.preventDefault();
      scrollPrev();
    } else if (event.key === (vertical ? "ArrowDown" : "ArrowRight")) {
      event.preventDefault();
      scrollNext();
    }
  }

  function handleFocus(event: FocusEvent<HTMLDivElement>) {
    onFocus?.(event);
    // Only keyboard focus pauses; a mouse click on a control must not freeze the carousel.
    if (event.target.matches(":focus-visible")) setFocused(true);
  }

  function handleBlur(event: FocusEvent<HTMLDivElement>) {
    onBlur?.(event);
    if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false);
  }

  return (
    <CarouselContext.Provider
      value={{
        api,
        autoplay: {
          enabled,
          paused: userPaused,
          playing,
          toggle: () => setUserPaused((paused) => !paused),
        },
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
        className={cn("relative flex flex-col gap-md", className)}
        data-autoplay={enabled ? (playing ? "playing" : "paused") : undefined}
        data-orientation={orientation}
        data-slot="carousel"
        onBlur={handleBlur}
        onFocus={handleFocus}
        onKeyDown={handleKeyDown}
        onMouseEnter={(event) => {
          onMouseEnter?.(event);
          setHovered(true);
        }}
        onMouseLeave={(event) => {
          onMouseLeave?.(event);
          setHovered(false);
        }}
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
    <div
      className={cn("overflow-hidden", orientation === "horizontal" && "-my-(--spacing-s) py-s")}
      data-slot="carousel-content"
      ref={carouselRef}
    >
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
        orientation === "horizontal" ? "pl-(--spacing-md)" : "pt-md",
        className,
      )}
      data-slot="carousel-item"
      role="group"
      {...props}
    />
  );
}

type CarouselControlProps = Omit<
  Extract<ComponentProps<typeof Button>, { presentation: "icon" }>,
  "presentation" | "aria-label" | "children"
> & { "aria-label"?: string };

export function CarouselPrevious({
  "aria-label": label = "Previous slide",
  className,
  ...props
}: CarouselControlProps) {
  const { canScrollPrev, scrollPrev } = useCarousel();

  return (
    <Button
      aria-label={label}
      className={cn("size-12 rounded-full border-transparent bg-card [&_svg]:size-5", className)}
      data-slot="carousel-previous"
      disabled={!canScrollPrev}
      onClick={scrollPrev}
      presentation="icon"
      size="sm"
      variant="outline"
      {...props}
    >
      <ArrowLeft />
    </Button>
  );
}

export function CarouselNext({
  "aria-label": label = "Next slide",
  className,
  ...props
}: CarouselControlProps) {
  const { canScrollNext, scrollNext } = useCarousel();

  return (
    <Button
      aria-label={label}
      className={cn("size-12 rounded-full border-transparent bg-card [&_svg]:size-5", className)}
      data-slot="carousel-next"
      disabled={!canScrollNext}
      onClick={scrollNext}
      presentation="icon"
      size="sm"
      {...props}
    >
      <ArrowRight />
    </Button>
  );
}

/** Shows "current / total" and one indicator per slide. */
export function CarouselStatus({ className, ...props }: ComponentProps<"div">) {
  const { api, autoplay, scrollTo, selectedIndex, slideCount } = useCarousel();

  return (
    <div
      className={cn("flex items-center gap-sm", className)}
      data-slot="carousel-status"
      {...props}
    >
      {/* A position that changes by itself is not announced. */}
      <span
        aria-live={autoplay.playing ? "off" : undefined}
        className="order-last whitespace-nowrap text-sm text-muted-foreground"
        role="status"
      >
        {slideCount > 0 ? `${selectedIndex + 1} / ${slideCount}` : "0 / 0"}
      </span>
      <div className="flex flex-wrap items-center gap-s">
        {(api?.scrollSnapList() ?? []).map((snap, index) => (
          <Button
            aria-current={index === selectedIndex ? "true" : undefined}
            aria-label={`Go to slide ${index + 1}`}
            className="grid min-h-6 min-w-6 cursor-pointer place-items-center rounded-sm focus-visible:outline-2 focus-visible:outline-ring"
            key={snap}
            onClick={() => scrollTo(index)}
            type="button"
            unstyled
          >
            <ProgressSegment active={index === selectedIndex} />
          </Button>
        ))}
      </div>
    </div>
  );
}

/** Pauses or resumes autoplay. Renders nothing unless the carousel can slide on its own. */
export function CarouselAutoplayToggle({
  className,
  ...props
}: Omit<
  Extract<ComponentProps<typeof Button>, { presentation: "icon" }>,
  "presentation" | "aria-label" | "children"
>) {
  const { autoplay } = useCarousel();
  if (!autoplay.enabled) return null;

  return (
    <Button
      aria-label={autoplay.paused ? "Start autoplay" : "Pause autoplay"}
      className={className}
      data-slot="carousel-autoplay-toggle"
      onClick={autoplay.toggle}
      presentation="icon"
      size="sm"
      variant="outline"
      {...props}
    >
      {autoplay.paused ? <Play /> : <Pause />}
    </Button>
  );
}
