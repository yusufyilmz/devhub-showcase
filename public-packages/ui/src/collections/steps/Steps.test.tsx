// @vitest-environment jsdom

import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { Steps } from "./index";

const items = [
  { description: "Choose a preset", id: "theme", title: "Theme" },
  { controls: "colors", icon: <span>palette</span>, id: "color", title: "Color" },
  { disabled: true, id: "font", title: "Font" },
];

describe("Steps", () => {
  afterEach(cleanup);

  it("renders a read-only sequence with numbered fallbacks and decorative icons", () => {
    render(<Steps aria-label="Appearance" current={1} items={items} />);
    const list = screen.getByRole("list", { name: "Appearance" });
    const rows = within(list).getAllByRole("listitem");
    expect(rows).toHaveLength(3);
    expect(rows[0]?.textContent).toContain("1ThemeChoose a preset");
    expect(rows[1]?.getAttribute("aria-current")).toBe("step");
    expect(screen.getByText("palette").closest('[aria-hidden="true"]')).toBeTruthy();
    expect(screen.queryByRole("button")).toBeNull();
  });

  it("requests a step change and follows the controlled selection", () => {
    const onStepChange = vi.fn();
    const { rerender } = render(<Steps current={0} items={items} onStepChange={onStepChange} />);
    const color = screen.getByRole("button", { name: "Color" });
    expect(color.getAttribute("aria-controls")).toBe("colors");
    fireEvent.click(color);
    fireEvent.click(screen.getByRole("button", { name: "Font" }));
    expect(onStepChange).toHaveBeenCalledExactlyOnceWith(1);
    expect(color.hasAttribute("aria-current")).toBe(false);
    rerender(<Steps current={1} items={items} onStepChange={onStepChange} />);
    expect(color.getAttribute("aria-current")).toBe("step");
    expect(screen.getAllByRole("button", { current: "step" })).toHaveLength(1);
  });

  it("uses structured content only for read-only lists so buttons never contain links", () => {
    const steps = [{ ...items[0]!, content: <a href="#theme">Choose theme</a> }];
    const { rerender } = render(<Steps items={steps} />);
    expect(screen.getByRole("link", { name: "Choose theme" })).toBeTruthy();
    rerender(<Steps items={steps} onStepChange={vi.fn()} />);
    expect(screen.queryByRole("link")).toBeNull();
    expect(screen.getByRole("button", { name: /Theme\s*Choose a preset/ })).toBeTruthy();
  });
});
