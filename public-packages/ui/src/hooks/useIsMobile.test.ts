// @vitest-environment jsdom
import { createElement } from "react";
import { renderToString } from "react-dom/server";

import { act, cleanup, renderHook } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { useIsMobile } from "./useIsMobile";

const listeners = new Set<() => void>();
function setWidth(width: number) {
  vi.stubGlobal("innerWidth", width);
  for (const listener of [...listeners]) listener();
}

function Probe() {
  return createElement("span", null, String(useIsMobile()));
}

describe("useIsMobile", () => {
  beforeEach(() => {
    vi.stubGlobal("matchMedia", (query: string) => ({
      addEventListener: (_: string, listener: () => void) => listeners.add(listener),
      get matches() {
        return window.innerWidth <= Number(/max-width: (\d+)px/.exec(query)?.[1]);
      },
      removeEventListener: (_: string, listener: () => void) => listeners.delete(listener),
    }));
  });

  afterEach(() => {
    cleanup();
    listeners.clear();
    vi.unstubAllGlobals();
  });

  it("is mobile below 768 pixels and follows the viewport", () => {
    setWidth(767);
    const { result } = renderHook(useIsMobile);
    expect(result.current).toBe(true);

    act(() => setWidth(768));
    expect(result.current).toBe(false);

    act(() => setWidth(390));
    expect(result.current).toBe(true);
  });
});

describe("useIsMobile on the server", () => {
  it("is not mobile", () => {
    expect(renderToString(createElement(Probe))).toBe("<span>false</span>");
  });
});
