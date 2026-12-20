// @vitest-environment jsdom

import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import ExamplePage from "./page";

vi.mock("../../../lib/locale", () => ({ getLocale: async () => "tr" }));
describe("Fictional portfolio", () => {
  afterEach(cleanup);
  it("renders a working sample site with a matching CV and localized route back to the gallery", async () => {
    render(await ExamplePage({ params: Promise.resolve({ slug: "maya-chen" }) }));
    expect(screen.getByRole("link", { name: "Tüm örnekler" }).getAttribute("href")).toBe(
      "/tr#examples",
    );
    expect(screen.getByRole("link", { name: "Bu düzeni kullan" }).getAttribute("href")).toBe(
      "/start?layout=designer&lang=tr",
    );
    expect(
      screen
        .getAllByRole("link", { name: /download cv/i })
        .some((el) => el.getAttribute("href") === "/examples/maya-chen/cv.pdf"),
    ).toBe(true);
    expect(screen.getByText("Atlas wayfinding")).toBeTruthy();
  });
});
