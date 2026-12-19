// @vitest-environment jsdom
import { act, cleanup, fireEvent, render } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { timeLayouts } from "../../sections/time-layouts";
import { ComposedSection } from "./ComposedSection";
import { SectionCountdown } from "./SectionCountdown";

const config = {
  completion: "Now open",
  target: "2030-06-01T22:00:00Z",
  timeZone: "Europe/Madrid",
};

describe("Timed sections", () => {
  beforeEach(() => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date("2030-06-01T21:59:57.900Z"));
  });
  afterEach(() => {
    cleanup();
    vi.useRealTimers();
    vi.unstubAllGlobals();
  });

  it("rounds up until the target, formats the event in its zone and stops on completion", () => {
    const { getByRole, container, queryByRole } = render(<SectionCountdown config={config} />);
    expect(container.querySelector("time")?.dateTime).toBe(config.target);
    expect(container.querySelector("time")?.textContent).toContain("00:00");
    expect(getByRole("timer").textContent).toContain("03");
    act(() => vi.advanceTimersByTime(2099));
    expect(getByRole("timer").textContent).toContain("01");
    act(() => vi.advanceTimersByTime(1));
    expect(queryByRole("timer")).toBeNull();
    expect(getByRole("status").textContent).toBe(config.completion);
    expect(vi.getTimerCount()).toBe(0);
  });

  it("starts paused under reduced motion and catches up to the absolute deadline on resume", () => {
    vi.stubGlobal("matchMedia", () => ({
      addEventListener: vi.fn(),
      matches: true,
      removeEventListener: vi.fn(),
    }));
    const { getByRole } = render(<SectionCountdown config={config} />);
    act(() => vi.advanceTimersByTime(1300));
    expect(getByRole("timer").textContent).toContain("03");
    fireEvent.click(getByRole("button", { name: "Resume countdown" }));
    expect(getByRole("timer").textContent).toContain("01");
    fireEvent.click(getByRole("button", { name: "Pause countdown" }));
    act(() => vi.advanceTimersByTime(800));
    expect(getByRole("status").textContent).toBe(config.completion);
  });

  it("keeps a paused display frozen across browser timeout limits, then completes", () => {
    const farAhead = { ...config, target: "2030-07-01T22:00:00Z" };
    const { getByRole } = render(<SectionCountdown config={farAhead} />);
    fireEvent.click(getByRole("button", { name: "Pause countdown" }));
    const frozen = getByRole("timer").textContent;
    act(() => vi.advanceTimersByTime(2_147_483_647));
    expect(getByRole("timer").textContent).toBe(frozen);
    act(() => vi.advanceTimersByTime(Date.parse(farAhead.target) - Date.now()));
    expect(getByRole("status").textContent).toBe(config.completion);
  });

  it("uses only the first current marker even after duplicating a selected card", () => {
    const section = timeLayouts([]).find((entry) => entry.kind === "Current milestone")?.draft;
    if (!section) throw new Error("Missing milestone");
    const group = section.document.content[0];
    if (group?.kind !== "group") throw new Error("Missing group");
    const duplicate = group.children.at(-1);
    if (duplicate?.kind !== "card") throw new Error("Missing card");
    duplicate.current = true;
    const { container } = render(
      <ComposedSection
        assetUrl={() => ""}
        hrefForPage={() => undefined}
        section={section}
        width="contained"
      />,
    );
    expect(container.querySelectorAll('li[aria-current="step"]')).toHaveLength(1);
    expect(container.querySelector("li[aria-current]")?.textContent).toContain("Prototype");
  });
});
