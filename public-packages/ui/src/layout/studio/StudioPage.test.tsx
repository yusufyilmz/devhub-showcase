// @vitest-environment jsdom
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { StudioPage } from "./StudioPage";

describe("StudioPage", () => {
  afterEach(cleanup);

  it("shows one title with its back link, description and actions, and no main of its own", () => {
    render(
      <StudioPage
        actions={<button type="button">New board</button>}
        back={{ href: "/studio", label: "Studio" }}
        description="Manage your boards."
        title="Boards"
      >
        Body
      </StudioPage>,
    );
    expect(screen.queryByRole("main")).toBeNull();
    expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);
    expect(screen.getByRole("link", { name: "Studio" }).getAttribute("href")).toBe("/studio");
    expect(screen.getByText("Manage your boards.")).toBeTruthy();
    expect(screen.getByRole("button", { name: "New board" })).toBeTruthy();
  });

  it("leaves the heading to pages that supply their own", () => {
    render(
      <StudioPage>
        <h1>Custom</h1>
      </StudioPage>,
    );
    expect(screen.getAllByRole("heading")).toHaveLength(1);
  });
});
