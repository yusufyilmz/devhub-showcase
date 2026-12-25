// @vitest-environment jsdom
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { StudioHome } from "./StudioHome";

describe("Studio site access", () => {
  afterEach(cleanup);
  it("keeps a claimed draft private and links to the stable ID after a rename", () => {
    render(
      <StudioHome
        builderEnabled
        sites={[
          { handle: "claimed", id: "one", published: false, settings: { title: "Kitchen" } },
          { handle: "kitchen", id: "two", published: true, settings: { title: "Kitchen" } },
        ]}
      />,
    );
    const links = screen.getAllByRole("link", { name: "Open site · Kitchen" });
    expect(links[0]?.getAttribute("href")).toEqual("/studio/sites/one");
    expect(links[0]?.closest("li")?.textContent).toContain("Private draft");
    expect(links[1]?.closest("li")?.textContent).toContain("Published");
  });
  it("keeps portfolio access and account tools available when PageForge is disabled", () => {
    render(<StudioHome builderEnabled={false} portfolioHref="/owner/edit" sites={[]} />);
    const paths = screen.getAllByRole("link").map((link) => link.getAttribute("href"));
    expect(paths).toEqual(
      expect.arrayContaining(["/studio/account", "/studio/billing", "/owner/edit"]),
    );
    expect(paths).not.toContain("/studio/sites");
  });
});
