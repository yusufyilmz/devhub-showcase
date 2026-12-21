// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { SiteBuilder, SitesView } from "./SitesView";

const settings = {
  homePageId: "home",
  navigation: ["home"],
  schemaVersion: 1 as const,
  theme: "system" as const,
  title: "Olive Kitchen",
};
const action = async () => {};
function openSite() {
  render(
    <SiteBuilder
      addTemplate={action}
      archived={[]}
      claimHandle={action}
      livePages={[{ changed: true, id: "home", path: "", title: "Welcome" }]}
      manage={action}
      pages={[
        { id: "home", slug: "home", title: "Welcome" },
        { id: "menu", slug: "menu", title: "Menu" },
      ]}
      restore={action}
      save={action}
      settingsSaved
      site={{ handle: null, id: "olive", settings }}
      usage={null}
    />,
  );
}
describe("Site Builder", () => {
  afterEach(cleanup);
  it("supports private creation and differentiates two similarly named sites by release and ID", () => {
    render(
      <SitesView
        createSite={action}
        sites={[
          { handle: "olive", id: "one", published: false, settings },
          { handle: "olive-two", id: "two", published: true, settings },
        ]}
        usage={null}
      />,
    );
    expect(screen.getByRole<HTMLInputElement>("textbox", { name: "Site handle" }).required).toBe(
      false,
    );
    const rows = screen.getAllByRole("link", { name: "Open site · Olive Kitchen" });
    expect(rows.map((link) => link.getAttribute("href"))).toEqual([
      "/studio/sites/one",
      "/studio/sites/two",
    ]);
    expect(rows[0]?.closest("li")?.textContent).toContain("Private draft");
    expect(rows[1]?.closest("li")?.textContent).toContain("Published");
  });
  it("opens each page in its own builder and keeps site actions separate", () => {
    openSite();
    for (const [name, id] of [
      ["Welcome", "home"],
      ["Menu", "menu"],
    ] as const) {
      const link = screen.getByRole("link", { name });
      const thumbnail = screen.getByTitle(`Saved draft of ${name}`);
      expect(thumbnail.getAttribute("src")).toBe(`/studio/sites/olive/pages/${id}/preview`);
      expect(thumbnail.closest("[inert]")).toBeTruthy();
      expect(thumbnail.closest("li")).toBe(link.closest("li"));
      expect(link.getAttribute("href")).toBe(`/studio/sites/olive/pages/${id}`);
    }
    expect(screen.getByRole("link", { name: "Create page" }).getAttribute("href")).toBe(
      "/studio/sites/olive/pages/new",
    );
    expect(screen.getByRole("link", { name: "Review publication" }).getAttribute("href")).toBe(
      "/studio/sites/olive/release",
    );
  });

  it("shows page release state by ID and confirms the settings save", () => {
    openSite();
    expect(screen.getByRole("link", { name: "Welcome" }).closest("li")?.textContent).toContain(
      "Live · Unpublished edits",
    );
    expect(screen.getByRole("link", { name: "Menu" }).closest("li")?.textContent).toContain(
      "Draft only",
    );
    fireEvent.click(screen.getByRole("button", { name: "Settings" }));
    expect(screen.getByText("Site settings saved.")).toBeTruthy();
  });

  it("switches page options without navigating and preserves unsaved settings", () => {
    openSite();
    const settings = screen.getByRole("button", { name: "Settings" });
    fireEvent.click(settings);
    fireEvent.change(screen.getByRole("textbox", { name: "Site name" }), {
      target: { value: "Edited kitchen" },
    });
    fireEvent.click(screen.getByRole("button", { name: "Page options for Menu" }));
    fireEvent.click(screen.getByText("Rename"));
    const rename = screen.getByRole("form", { name: "Rename page" });
    expect(within(rename).getByDisplayValue("Menu")).toBeTruthy();
    fireEvent.pointerDown(document.body);
    expect(screen.queryByRole("complementary")).toBeNull();
    fireEvent.click(settings);
    expect(screen.getByDisplayValue("Edited kitchen")).toBeTruthy();
    fireEvent.keyDown(document, { key: "Escape" });
    expect(settings.getAttribute("aria-expanded")).toBe("false");
  });
  it("keeps the selected appearance and ordered navigation in the settings form", () => {
    openSite();
    fireEvent.click(screen.getByRole("button", { name: "Settings" }));
    fireEvent.click(screen.getByRole("button", { name: "Mode: dark" }));
    fireEvent.click(screen.getByRole("switch", { name: "Show Menu in navigation" }));
    fireEvent.click(screen.getByRole("button", { name: "Move Menu up" }));
    const form = screen.getByRole("button", { name: "Save site settings" }).closest("form");
    if (!form) throw new Error("Missing settings form");
    const values = new FormData(form);
    expect(values.get("theme")).toBe("dark");
    expect(values.get("navigation")).toBe("menu,home");
  });
  it("previews site defaults on every page and can reset without changing navigation", () => {
    openSite();
    fireEvent.click(screen.getByRole("button", { name: "Font" }));
    fireEvent.click(screen.getByRole("button", { name: "Font: Editorial Serif" }));
    for (const preview of screen.getAllByTitle(/Saved draft of/)) {
      expect(JSON.parse(preview.getAttribute("data-site-appearance") ?? "null")).toMatchObject({
        font: "serif",
      });
    }
    const save = screen.getByRole("button", { name: "Save site settings" }) as HTMLButtonElement;
    if (!save.form) throw new Error("Missing save target");
    expect(JSON.parse(String(new FormData(save.form).get("appearance")))).toEqual({
      font: "serif",
    });
    fireEvent.click(screen.getByRole("button", { name: "Reset site theme" }));
    expect(new FormData(save.form).get("appearance")).toBe("{}");
    expect(new FormData(save.form).get("navigation")).toBe("home");
  });
  it("opens the public address from the publication review link", () => {
    window.history.replaceState(null, "", "#public-handle");
    try {
      openSite();
      expect(screen.getByRole("textbox", { name: "Site handle" })).toBeTruthy();
    } finally {
      window.history.replaceState(null, "", window.location.pathname);
    }
  });
});
