// @vitest-environment jsdom
import { act, cleanup, render } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { TypedPhrases } from "./TypedPhrases";

const phrases = ["ab", "cd"];
const typed = (root: HTMLElement) => root.querySelector("[data-typed]")?.textContent;

/** One timeout schedules the next, so time moves in small steps. */
function pass(ms: number) {
  for (let elapsed = 0; elapsed < ms; elapsed += 10) act(() => vi.advanceTimersByTime(10));
}

describe("TypedPhrases", () => {
  beforeEach(() => vi.useFakeTimers());
  afterEach(() => {
    cleanup();
    vi.useRealTimers();
    document.documentElement.removeAttribute("data-animation");
  });

  it("starts on the whole first phrase and lists every phrase for screen readers", () => {
    const { container } = render(<TypedPhrases phrases={phrases} />);
    expect(typed(container)).toBe("ab");
    expect(container.querySelector(".sr-only")?.textContent).toBe("ab, cd");
  });

  it("erases, types the next phrase and stops on the last one", () => {
    const { container } = render(<TypedPhrases holdMs={100} phrases={phrases} typeMs={20} />);
    pass(140);
    expect(typed(container)?.length).toBeLessThan(2);
    pass(1000);
    expect(typed(container)).toBe("cd");
  });

  it("goes round again when looping and holds while paused", () => {
    const { container, rerender } = render(
      <TypedPhrases holdMs={100} loop paused phrases={phrases} typeMs={20} />,
    );
    pass(1000);
    expect(typed(container)).toBe("ab");
    const seen = new Set<string>();
    rerender(<TypedPhrases holdMs={100} loop phrases={phrases} typeMs={20} />);
    for (let step = 0; step < 100; step += 1) {
      pass(10);
      seen.add(typed(container) ?? "");
    }
    expect(seen).toContain("cd");
    expect(seen).toContain("ab");
  });

  it("stays on the first phrase when animation is off", () => {
    document.documentElement.setAttribute("data-animation", "none");
    const { container } = render(<TypedPhrases holdMs={10} phrases={phrases} typeMs={10} />);
    pass(500);
    expect(typed(container)).toBe("ab");
  });
});
