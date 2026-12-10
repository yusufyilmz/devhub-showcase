// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { Switch } from "./Switch";

describe("Switch", () => {
  afterEach(cleanup);

  it("exposes an on/off switch role and toggles on click", () => {
    const onCheckedChange = vi.fn();
    render(<Switch aria-label="Public profile" onCheckedChange={onCheckedChange} />);
    const toggle = screen.getByRole("switch", { name: "Public profile" });
    expect(toggle.getAttribute("aria-checked")).toBe("false");
    fireEvent.click(toggle);
    expect(onCheckedChange).toHaveBeenCalledWith(true);
  });

  it("does not toggle when disabled", () => {
    const onCheckedChange = vi.fn();
    render(<Switch aria-label="Public profile" disabled onCheckedChange={onCheckedChange} />);
    fireEvent.click(screen.getByRole("switch", { name: "Public profile" }));
    expect(onCheckedChange).not.toHaveBeenCalled();
  });
});
