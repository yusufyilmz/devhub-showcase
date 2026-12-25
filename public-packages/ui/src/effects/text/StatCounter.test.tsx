// @vitest-environment jsdom
import { act, cleanup, render } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { StatCounter } from "./StatCounter";

const spoken = (root: HTMLElement) => root.querySelector(".sr-only")?.textContent;
const shown = (root: HTMLElement) => root.querySelector("[data-stat-value]")?.textContent;

describe("StatCounter", () => {
  beforeEach(() => vi.useFakeTimers());
  afterEach(() => {
    cleanup();
    vi.useRealTimers();
    document.documentElement.removeAttribute("data-animation");
  });

  it("gives screen readers the final formatted value from the start", () => {
    const { container } = render(
      <StatCounter locale="en-US" prefix="$" suffix="+" value={12500} />,
    );
    expect(spoken(container)).toBe("$12,500+");
  });

  it("counts from the start value to the value once in view", () => {
    const { container } = render(<StatCounter duration={1000} locale="en-US" value={100} />);
    expect(shown(container)).toBe("0");
    act(() => vi.advanceTimersByTime(500));
    const half = Number(shown(container));
    expect(half).toBeGreaterThan(0);
    expect(half).toBeLessThan(100);
    act(() => vi.advanceTimersByTime(600));
    expect(shown(container)).toBe("100");
  });

  it("keeps the decimals its format asks for", () => {
    const { container } = render(
      <StatCounter format={{ minimumFractionDigits: 1 }} locale="en-US" value={4.8} />,
    );
    expect(spoken(container)).toBe("4.8");
  });

  it("shows the value at once when animation is off", () => {
    document.documentElement.setAttribute("data-animation", "none");
    const { container } = render(<StatCounter locale="en-US" value={100} />);
    expect(shown(container)).toBe("100");
  });
});
