import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { LanguageSwitch } from "./language-switch";

/** Radix opens menus on pointer down with the primary button. */
const open = (trigger: HTMLElement) =>
  fireEvent.pointerDown(trigger, { button: 0, ctrlKey: false, pointerType: "mouse" });

describe("LanguageSwitch", () => {
  afterEach(() => {
    cleanup();
    // biome-ignore lint/suspicious/noDocumentCookie: reset the cookie the switcher writes
    document.cookie = "mydevstudio-locale=; Max-Age=0; Path=/";
    vi.unstubAllGlobals();
  });

  it("shows the current language code and lists every homepage", () => {
    render(<LanguageSwitch hrefs={{ en: "/", tr: "/tr" }} label="Switch language" locale="tr" />);
    const trigger = screen.getByRole("button", { name: "Switch language" });
    expect(trigger.textContent).toContain("tr");

    open(trigger);
    expect(screen.getByRole("menuitem", { name: /English/ }).getAttribute("href")).toBe("/");
    const current = screen.getByRole("menuitem", { name: /Türkçe/ });
    expect(current.getAttribute("href")).toBe("/tr");
    expect(current.getAttribute("aria-current")).toBe("true");
  });

  it("stores the choice in the locale cookie and hands it to the app's save function", () => {
    const saveLocale = vi.fn().mockResolvedValue(undefined);
    vi.stubGlobal("fetch", vi.fn());
    render(
      <LanguageSwitch
        hrefs={{ en: "/", tr: "/tr" }}
        label="Switch language"
        locale="en"
        saveLocale={saveLocale}
      />,
    );
    open(screen.getByRole("button", { name: "Switch language" }));
    fireEvent.click(screen.getByRole("menuitem", { name: /Türkçe/ }));

    expect(document.cookie).toContain("mydevstudio-locale=tr");
    expect(saveLocale).toHaveBeenCalledWith("tr");
    expect(fetch).not.toHaveBeenCalled();
  });
});
