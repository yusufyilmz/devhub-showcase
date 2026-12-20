// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { SectionLibrary } from "./SectionLibrary";
import { HomePreviewThemeProvider } from "./sections/PreviewTheme";

describe("SectionLibrary", () => {
  afterEach(cleanup);

  it("passes the Turkish search labels and keeps the selected section while filtering", () => {
    render(
      <HomePreviewThemeProvider>
        <SectionLibrary action={{ href: "/login", label: "Giriş", signedIn: false }} locale="tr" />
      </HomePreviewThemeProvider>,
    );
    const search = screen.getByRole("searchbox", { name: "Bölüm örneklerini filtrele" });
    fireEvent.change(search, { target: { value: "nonexistent" } });
    expect(screen.getByText("Aramanızla eşleşen örnek yok.")).toBeTruthy();
    expect(screen.getByRole("region", { name: /bölüm örneği$/ })).toBeTruthy();
  });
});
