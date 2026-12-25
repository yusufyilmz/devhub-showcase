// @vitest-environment jsdom

import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import ExamplePage from "./page";

vi.mock(import("@/utils/locale"), () => ({ getLocale: async () => "tr" }));
describe("Fictional portfolio", () => {
  afterEach(cleanup);
  it.each([
    ["maya-chen", "designer", "Atlas wayfinding"],
    ["avery-morgan", "engineer", "Beacon developer portal"],
    ["alex-rivera", "consultant", "Discovery toolkit"],
  ])(
    "renders the %s sample, its CV and its localized layout link",
    async (slug, layout, project) => {
      render(await ExamplePage({ params: Promise.resolve({ slug }) }));
      expect(screen.getByRole("link", { name: "Tüm örnekler" }).getAttribute("href")).toBe(
        "/tr#examples",
      );
      expect(screen.getByRole("link", { name: "Bu düzeni kullan" }).getAttribute("href")).toBe(
        `/start?layout=${layout}&lang=tr`,
      );
      expect(screen.getByRole("link", { name: "Örnek CV’yi indir" }).getAttribute("href")).toBe(
        `/examples/${slug}/cv.pdf`,
      );
      expect(screen.getAllByText(project).length).toBeGreaterThan(0);
    },
  );
});
