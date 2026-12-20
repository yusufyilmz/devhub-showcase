// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { SiteThemeComparison } from "./SiteThemeComparison";

const initial = { brand: "burgundy", mode: "system", theme: "winter" } as const;

function click(name: string) {
  fireEvent.click(screen.getByRole("button", { name }));
}

describe("site theme comparison", () => {
  afterEach(cleanup);

  it("inspects one Forma fixture in different themes, modes and devices without leaking its selection", () => {
    const write = vi.fn();
    const save = vi.fn();
    render(<SiteThemeComparison initial={initial} save={save} theme={initial} write={write} />);
    click("Compare site themes");
    click("Riviera");
    expect(screen.getByRole("button", { name: "Riviera" })?.getAttribute("aria-pressed")).toBe(
      "true",
    );
    const lamp = screen.getByRole("img", { name: "Luna table lamp" });
    expect(lamp.closest("[data-theme]")?.getAttribute("data-theme")).toBe("riviera");
    click("Dark");
    click("Phone");
    click("Canopy");
    expect(lamp.closest("[data-theme]")?.getAttribute("data-mode")).toBe("dark");
    expect(lamp.closest("[data-theme]")?.getAttribute("data-theme")).toBe("canopy");
    expect(lamp.closest("[data-device]")?.getAttribute("data-device")).toBe("phone");
    click("Cancel");
    expect(write).not.toHaveBeenCalled();
    expect(save).not.toHaveBeenCalled();
    expect(document.documentElement.dataset.theme).not.toBe("canopy");
  });

  it("keeps the proposed choice after failure and applies it with explicit accents and original mode", async () => {
    const write = vi.fn();
    const save = vi.fn().mockResolvedValueOnce("stale").mockResolvedValueOnce("saved");
    render(<SiteThemeComparison initial={initial} save={save} theme={initial} write={write} />);
    click("Compare site themes");
    click("Kiln");
    click("Apply to draft");
    await screen.findByRole("alert");
    expect(screen.getByRole("button", { name: "Kiln" })?.getAttribute("aria-pressed")).toBe("true");
    expect(write).not.toHaveBeenCalled();
    click("Apply to draft");
    await waitFor(() => expect(write).toHaveBeenCalledWith({ ...initial, theme: "kiln" }));
    expect(save).toHaveBeenLastCalledWith(
      { brand: "burgundy", theme: "winter" },
      { brand: "burgundy", theme: "kiln" },
    );
  });
});
