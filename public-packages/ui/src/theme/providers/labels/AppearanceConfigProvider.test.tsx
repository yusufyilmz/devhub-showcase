// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { AppearanceOptions } from "../../appearance/appearance-options/AppearanceOptions";
import { AppearanceConfigProvider } from "./AppearanceConfigProvider";

const labels = {
  clearSearch: "Aramayı temizle",
  empty: "Ayar bulunamadı.",
  names: { brand: "Marka paleti", Color: "Renk", "mode.light": "açık", radius: "Köşeler" },
  reset: "Görünümü sıfırla",
  search: "Görünümde ara",
};
const search = (name: string, value: string) =>
  fireEvent.change(screen.getByRole("searchbox", { name }), { target: { value } });

describe("AppearanceConfigProvider", () => {
  afterEach(cleanup);

  it("shows and announces the host's text and matches it when searching", () => {
    render(
      <AppearanceConfigProvider labels={{ ...labels, locale: "tr" }}>
        <AppearanceOptions />
      </AppearanceConfigProvider>,
    );
    expect(screen.getByRole("button", { name: "Görünümü sıfırla" })).toBeTruthy();

    search("Görünümde ara", "KÖŞELER");
    expect(screen.getByRole("group", { name: "Köşeler" })).toBeTruthy();
    expect(screen.getByRole("button", { name: "Aramayı temizle" })).toBeTruthy();

    search("Görünümde ara", "zzzz");
    expect(screen.getByRole("status").textContent).toBe("Ayar bulunamadı.");
  });

  it("removes hidden settings from the panel and from search", () => {
    render(
      <AppearanceConfigProvider hidden={["companion", "portfolio-theme"]}>
        <AppearanceOptions />
      </AppearanceConfigProvider>,
    );
    expect(screen.queryByRole("button", { name: "Hide companion" })).toBeNull();

    search("Search appearance", "companion");
    expect(screen.queryByRole("group", { name: "Companion" })).toBeNull();
    expect(screen.queryByRole("button", { name: "Hide companion" })).toBeNull();
    search("Search appearance", "portfolio preset");
    expect(screen.queryByRole("group", { name: "Portfolio preset" })).toBeNull();
  });
});
