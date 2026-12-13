// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { PreviewToolbar } from "./PreviewToolbar";

describe("PreviewToolbar", () => {
  afterEach(cleanup);

  it("groups device and appearance choices and marks the current ones as pressed", () => {
    render(
      <PreviewToolbar
        appearance="dark"
        device="phone"
        onAppearanceChange={() => {}}
        onDeviceChange={() => {}}
      />,
    );

    expect(screen.getByRole("group", { name: "Preview device" })).toBeTruthy();
    expect(screen.getByRole("group", { name: "Website appearance" })).toBeTruthy();
    expect(screen.getByRole("button", { name: "Phone" }).getAttribute("aria-pressed")).toBe("true");
    expect(screen.getByRole("button", { name: "Dark" }).getAttribute("aria-pressed")).toBe("true");
    expect(screen.getByRole("button", { name: "Desktop" }).getAttribute("aria-pressed")).toBe(
      "false",
    );
  });

  it("reports each choice without changing the other group", () => {
    const onDeviceChange = vi.fn();
    const onAppearanceChange = vi.fn();
    render(
      <PreviewToolbar
        appearance="light"
        device="desktop"
        labels={{ light: "Clair" }}
        onAppearanceChange={onAppearanceChange}
        onDeviceChange={onDeviceChange}
      />,
    );

    fireEvent.click(screen.getByRole("button", { name: "Phone" }));
    expect(onDeviceChange).toHaveBeenCalledWith("phone");
    fireEvent.click(screen.getByRole("button", { name: "Clair" }));
    expect(onAppearanceChange).toHaveBeenCalledWith("light");
    expect(onDeviceChange).toHaveBeenCalledTimes(1);
  });

  it("merges caller padding with the preview toolbar's spacing", () => {
    const props = {
      appearance: "light",
      device: "desktop",
      onAppearanceChange: vi.fn(),
      onDeviceChange: vi.fn(),
    } as const;
    const { container, rerender } = render(<PreviewToolbar {...props} />);
    const toolbar = container.querySelector('[data-slot="preview-toolbar"]');
    expect(toolbar?.classList.contains("p-s")).toBe(true);

    rerender(<PreviewToolbar {...props} className="p-0" />);
    expect(toolbar?.classList.contains("p-0")).toBe(true);
    expect(toolbar?.classList.contains("p-s")).toBe(false);
  });
});
