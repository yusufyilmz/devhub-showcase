import { vi } from "vitest";

if (typeof window !== "undefined") {
  vi.stubGlobal(
    "ResizeObserver",
    class {
      observe() {}
      unobserve() {}
      disconnect() {}
    },
  );
  if (!window.matchMedia)
    vi.stubGlobal("matchMedia", (media: string) =>
      Object.assign(new EventTarget(), {
        addListener() {},
        matches: false,
        media,
        onchange: null,
        removeListener() {},
      }),
    );
}
