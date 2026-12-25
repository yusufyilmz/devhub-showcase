// @vitest-environment jsdom
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { ThemePreviewProvider } from "@mystudio/ui/preview-theme";

import { HomeLibrarySection } from "./HomeLibrarySection";

describe("HomeLibrarySection", () => {
  afterEach(() => {
    cleanup();
    vi.unstubAllGlobals();
  });

  it("waits for the library to approach the viewport before mounting the picker", async () => {
    let enter: (() => void) | undefined;
    const disconnect = vi.fn();
    vi.stubGlobal(
      "IntersectionObserver",
      class {
        constructor(callback: (entries: { isIntersecting: boolean }[]) => void) {
          enter = () => callback([{ isIntersecting: true }]);
        }
        observe() {}
        disconnect = disconnect;
      },
    );
    render(
      <HomeLibrarySection
        action={{ href: "/login", label: "Start", signedIn: false }}
        locale="en"
      />,
    );
    expect(screen.queryByRole("searchbox")).toBeNull();
    expect(enter).toBeDefined();
    act(() => enter?.());
    expect(await screen.findByRole("searchbox", {}, { timeout: 10000 })).toBeTruthy();
    expect(disconnect).toHaveBeenCalled();
  });

  it("passes the Turkish search labels and keeps the selected section while filtering", async () => {
    render(
      <ThemePreviewProvider>
        <HomeLibrarySection
          action={{ href: "/login", label: "Giriş", signedIn: false }}
          locale="tr"
        />
      </ThemePreviewProvider>,
    );
    const search = await screen.findByRole(
      "searchbox",
      { name: "Bölüm örneklerini filtrele" },
      { timeout: 10000 },
    );
    fireEvent.change(search, { target: { value: "nonexistent" } });
    expect(screen.getByText("Aramanızla eşleşen örnek yok.")).toBeTruthy();
    expect(screen.getByRole("region", { name: /bölüm örneği$/ })).toBeTruthy();
  });
});
