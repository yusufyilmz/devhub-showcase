// @vitest-environment jsdom

import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { LanguageSwitch } from "./language-switch";

describe("LanguageSwitch", () => {
  afterEach(() => {
    cleanup();
    // biome-ignore lint/suspicious/noDocumentCookie: reset the cookie the switcher writes
    document.cookie = "mydevstudio-locale=; Max-Age=0; Path=/";
    vi.unstubAllGlobals();
  });

  it("offers the other homepage and stores the choice in the locale cookie", () => {
    vi.stubGlobal("fetch", vi.fn());
    render(<LanguageSwitch hrefs={{ en: "/", tr: "/tr" }} label="Switch language" locale="en" />);
    const link = screen.getByRole("link", { name: "Switch language" });
    expect(link.getAttribute("href")).toBe("/tr");
    expect(link.textContent).toBe("Türkçe");

    fireEvent.click(link);
    expect(document.cookie).toContain("mydevstudio-locale=tr");
    expect(fetch).not.toHaveBeenCalled();
  });

  it("hands the choice to the app-supplied save function without calling the network", async () => {
    const saveLocale = vi.fn().mockResolvedValue(undefined);
    vi.stubGlobal("fetch", vi.fn());
    render(
      <LanguageSwitch
        hrefs={{ en: "/", tr: "/tr" }}
        label="Switch language"
        locale="tr"
        saveLocale={saveLocale}
      />,
    );
    fireEvent.click(screen.getByRole("link", { name: "Switch language" }));
    expect(screen.getByRole("link", { name: "Switch language" }).getAttribute("href")).toBe("/");
    expect(saveLocale).toHaveBeenCalledWith("en");
    expect(fetch).not.toHaveBeenCalled();
  });
});
