// @vitest-environment jsdom
import { cleanup, render, screen, within } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { StudioLayout } from "./index";

describe("StudioLayout", () => {
  afterEach(cleanup);
  it("keeps one page-owned main and all host controls", () => {
    render(
      <StudioLayout
        footerGroups={[{ links: [{ href: "/manage", label: "Workspace" }], title: "Manage" }]}
        links={[{ href: "/manage", label: "Workspace" }]}
        tools={<button type="button">Profile</button>}
      >
        <main id="admin-content">Workspace</main>
      </StudioLayout>,
    );
    expect(screen.getByRole("main").id).toBe("admin-content");
    expect(screen.getByRole("link", { name: "Skip to content" }).getAttribute("href")).toBe(
      "#admin-content",
    );
    const header = within(screen.getByRole("banner"));
    expect(header.getByRole("button", { name: "Profile" })).toBeTruthy();
    expect(header.getByRole("link", { name: "Workspace" }).getAttribute("href")).toBe("/manage");
    expect(screen.getByRole("contentinfo").querySelector('a[href="/manage"]')).toBeTruthy();
  });
  it("supports an editor without footer and a custom skip target", () => {
    render(
      <StudioLayout
        contentId="editor"
        homeHref="/tr"
        links={[{ href: "/tr#questions", label: "Yardım" }]}
        showFooter={false}
      >
        <main id="editor">Editor</main>
      </StudioLayout>,
    );
    expect(screen.queryByRole("contentinfo")).toBeNull();
    expect(screen.getByRole("link", { name: "Yardım" })).toBeTruthy();
    expect(screen.getByRole("banner").querySelector('a[href="/tr#questions"]')).toBeTruthy();
    expect(document.querySelector('[data-slot="skip-link"]')?.getAttribute("href")).toBe("#editor");
  });
});
