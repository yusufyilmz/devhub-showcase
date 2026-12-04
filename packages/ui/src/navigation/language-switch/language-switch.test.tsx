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

  it("saves the choice to the signed-in account preferences", async () => {
    const fetchMock = vi
      .fn()
      .mockResolvedValueOnce(new Response(JSON.stringify({ accountId: "a1" })))
      .mockResolvedValueOnce(new Response(JSON.stringify({ saved: true })));
    vi.stubGlobal("fetch", fetchMock);
    render(
      <LanguageSwitch
        hrefs={{ en: "/", tr: "/tr" }}
        label="Switch language"
        locale="tr"
        signedIn
      />,
    );
    fireEvent.click(screen.getByRole("link", { name: "Switch language" }));
    expect(screen.getByRole("link", { name: "Switch language" }).getAttribute("href")).toBe("/");
    await vi.waitFor(() => expect(fetchMock).toHaveBeenCalledTimes(2));
    const [, patch] = fetchMock.mock.calls[1] as [string, RequestInit];
    expect(patch.method).toBe("PATCH");
    expect(JSON.parse(String(patch.body))).toEqual({
      accountId: "a1",
      preferences: { locale: "en" },
    });
  });
});
