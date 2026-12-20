// @vitest-environment jsdom
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { SiteLanguages } from "./SiteLanguages";

const pages = [
  { id: "about", slug: "about", title: "About" },
  { id: "tr", slug: "hakkinda", title: "Hakkında" },
];
const pair = { locale: "tr" as const, pageId: "tr", sourcePageId: "about" };
const settings = {
  homePageId: null,
  navigation: [],
  schemaVersion: 1 as const,
  theme: "system" as const,
  title: "Olive Kitchen",
};
const published = {
  active: "current",
  handle: "olive",
  livePages: [
    { changed: false, id: "about", path: "about", title: "About" },
    { changed: true, id: "tr", path: "tr/about", title: "Hakkında" },
  ],
  liveTranslations: [pair],
};
function openLanguages(translations: (typeof pair)[], live = published) {
  render(
    <SiteLanguages
      action={async () => {}}
      pages={pages}
      publication={live}
      settings={{ ...settings, translations }}
      siteId="olive"
    />,
  );
}

describe("Site languages", () => {
  afterEach(cleanup);
  it("shows each language's release status and links both editors in one workspace", () => {
    openLanguages([pair]);
    expect(screen.getByText("EN · Published")).toBeTruthy();
    expect(screen.getByText("TR · Draft changes")).toBeTruthy();
    expect(screen.getByRole("link", { name: "Edit About" }).getAttribute("href")).toBe(
      "/studio/sites/olive/pages/about",
    );
    expect(screen.getByRole("link", { name: "Edit Hakkında" }).getAttribute("href")).toBe(
      "/studio/sites/olive/pages/tr",
    );
  });
  it("keeps the released counterpart visible when its draft link is removed", () => {
    openLanguages([]);
    expect(screen.getAllByText("TR · Missing")).toHaveLength(2);
    expect(screen.getByRole("link", { name: "/olive/tr/about" }).getAttribute("href")).toBe(
      "/olive/tr/about",
    );
    expect(screen.queryByRole("button", { name: "Unlink" })).toBeNull();
  });
  it("does not imply a newly linked pair was already published", () => {
    openLanguages([pair], { ...published, liveTranslations: [] });
    expect(screen.getByText("TR · Draft only")).toBeTruthy();
    expect(screen.queryByRole("link", { name: "/olive/tr/about" })).toBeNull();
  });
});
