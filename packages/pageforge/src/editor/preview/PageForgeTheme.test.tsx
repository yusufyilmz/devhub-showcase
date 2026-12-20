// @vitest-environment jsdom
import { act, cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { PageForgeTheme } from "./PageForgeTheme";

describe("PageForge theme", () => {
  afterEach(() => {
    cleanup();
    vi.unstubAllGlobals();
  });

  it("follows the operating system independently of the enclosing theme", () => {
    const media = Object.assign(new EventTarget(), { matches: true });
    const matchMedia = vi.fn(() => media);
    vi.stubGlobal("matchMedia", matchMedia);
    render(
      <div data-mode="light">
        <PageForgeTheme data-testid="system-site" theme="system" />
        <PageForgeTheme data-testid="fixed-site" theme="light" />
      </div>,
    );
    expect(matchMedia).toHaveBeenCalledWith("(prefers-color-scheme: dark)");
    expect(screen.getByTestId("system-site").getAttribute("data-mode")).toBe("dark");
    expect(screen.getByTestId("fixed-site").getAttribute("data-mode")).toBe("light");
    act(() => {
      media.matches = false;
      media.dispatchEvent(new Event("change"));
    });
    expect(screen.getByTestId("system-site").getAttribute("data-mode")).toBe("light");
  });
});
