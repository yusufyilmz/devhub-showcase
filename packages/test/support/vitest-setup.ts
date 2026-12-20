// DOM matchers and browser shims are only useful in DOM environments (jsdom pragma);
// node-environment files skip loading them.
if (typeof window !== "undefined") {
  await import("@testing-library/jest-dom/vitest");

  class ResizeObserverMock {
    observe() {}
    unobserve() {}
    disconnect() {}
  }

  globalThis.ResizeObserver = ResizeObserverMock;

  if (typeof window.matchMedia !== "function") {
    window.matchMedia = (media) =>
      Object.assign(new EventTarget(), {
        addListener() {
          // Legacy listener API. Tests use addEventListener.
        },
        matches: false,
        media,
        onchange: null,
        removeListener() {
          // Legacy listener API. Tests use removeEventListener.
        },
      });
  }
}

export {};
