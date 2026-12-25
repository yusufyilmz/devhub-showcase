// @vitest-environment jsdom
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import {
  Carousel,
  CarouselAutoplayToggle,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselProps,
  CarouselStatus,
} from "./Carousel";

const { api, engine, glide, listeners, useEmbla } = vi.hoisted(() => {
  const listeners = new Map<string, Set<() => void>>();
  const engine = { options: { loop: true } };
  const glide = { isPlaying: vi.fn(), play: vi.fn(), reset: vi.fn(), stop: vi.fn() };
  const api = {
    canScrollNext: () => true,
    canScrollPrev: () => true,
    internalEngine: () => engine,
    off: (name: string, listener: () => void) => {
      listeners.get(name)?.delete(listener);
      return api;
    },
    on: (name: string, listener: () => void) => {
      listeners.set(name, (listeners.get(name) ?? new Set()).add(listener));
      return api;
    },
    plugins: () => ({ autoScroll: glide }),
    scrollNext: vi.fn(),
    scrollPrev: vi.fn(),
    scrollSnapList: () => [0, 1, 2, 3],
    scrollTo: vi.fn(),
    selectedScrollSnap: () => 0,
  };
  const ref = () => {};
  const useEmbla = vi.fn((_options?: { loop?: boolean }, _plugins?: { name: string }[]) => [
    ref,
    api,
  ]);
  return { api, engine, glide, listeners, useEmbla };
});

// jsdom has no layout, so a stand-in hands over the controls Embla would. The story runs the real one.
vi.mock("embla-carousel-react", () => ({ default: useEmbla }));

function show(props: Partial<CarouselProps> = {}) {
  return render(
    <Carousel aria-label="Projects" autoplay="glide" {...props}>
      <CarouselContent>
        {["one", "two", "three", "four"].map((name) => (
          <CarouselItem key={name}>{name}</CarouselItem>
        ))}
      </CarouselContent>
      <CarouselPrevious />
      <CarouselStatus />
      <CarouselNext />
      <CarouselAutoplayToggle />
    </Carousel>,
  );
}

const carousel = () => screen.getByRole("region", { name: "Projects" });
const click = (name: string) => fireEvent.click(screen.getByRole("button", { name }));
const last = (spy: { mock: { invocationCallOrder: number[] } }) =>
  spy.mock.invocationCallOrder.at(-1) ?? 0;
const gliding = () => last(glide.play) > last(glide.stop);
const emit = (name: string) =>
  act(async () => {
    for (const listener of listeners.get(name) ?? []) listener();
  });

function reduceMotion(matches: boolean) {
  vi.stubGlobal("matchMedia", () => ({
    addEventListener: () => {},
    matches,
    removeEventListener: () => {},
  }));
}

describe("Carousel gliding", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    listeners.clear();
    engine.options.loop = true;
    reduceMotion(false);
  });

  afterEach(() => {
    cleanup();
    vi.unstubAllGlobals();
    document.documentElement.removeAttribute("data-effect-allow-continuous");
  });

  it("loops and glides without pausing for itself", () => {
    show();
    const [options, plugins] = useEmbla.mock.lastCall ?? [];
    expect(options?.loop).toBe(true);
    expect(plugins?.map((plugin) => plugin.name)).toEqual(["autoScroll"]);
    expect(gliding()).toBe(true);
    expect(carousel().getAttribute("data-autoplay")).toBe("playing");
    expect(screen.getByRole("status").getAttribute("aria-live")).toBe("off");
  });

  it("leaves the glide out of a stepped autoplay", () => {
    show({ autoplay: 2000 });
    expect(useEmbla.mock.lastCall?.[1]).toBeUndefined();
    expect(glide.play).not.toHaveBeenCalled();
  });

  it("stops from the toggle and stays stopped when a drag restarts it", async () => {
    show();
    click("Pause autoplay");
    expect(gliding()).toBe(false);
    glide.stop.mockClear();
    await emit("autoScroll:play");
    expect(glide.stop).toHaveBeenCalled();
    click("Start autoplay");
    expect(gliding()).toBe(true);
  });

  it("waits under the pointer", () => {
    show();
    fireEvent.mouseEnter(carousel());
    expect(gliding()).toBe(false);
    fireEvent.mouseLeave(carousel());
    expect(gliding()).toBe(true);
  });

  it("keeps gliding after the carousel re-measures", async () => {
    show();
    glide.play.mockClear();
    await emit("reInit");
    expect(glide.play).toHaveBeenCalled();
  });

  it.each([
    ["Next slide", api.scrollNext],
    ["Previous slide", api.scrollPrev],
    ["Go to slide 3", api.scrollTo],
  ])("lets %s move the slides while they glide", (name, scroll) => {
    show();
    click(name);
    // The glide overrides a scroll unless it is reset first.
    expect(last(glide.reset)).toBeGreaterThan(0);
    expect(last(glide.reset)).toBeLessThan(last(scroll));
  });

  it.each([
    ["the device asks for reduced motion", () => reduceMotion(true)],
    [
      "continuous effects are turned off",
      () => document.documentElement.setAttribute("data-effect-allow-continuous", "0"),
    ],
    [
      "there are too few slides to loop",
      () => {
        engine.options.loop = false;
      },
    ],
  ])("stays still when %s", (_reason, arrange) => {
    arrange();
    show();
    expect(glide.play).not.toHaveBeenCalled();
    expect(screen.queryByRole("button", { name: /autoplay/ })).toBeNull();
    expect(screen.getByRole("status").getAttribute("aria-live")).toBeNull();
  });
});
