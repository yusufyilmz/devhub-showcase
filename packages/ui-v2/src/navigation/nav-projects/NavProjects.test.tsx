// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { NavProjects } from "./NavProjects";

describe("NavProjects", () => {
  afterEach(cleanup);

  it("lists projects as links and opens each row's action menu", () => {
    const onRename = vi.fn();
    render(
      <NavProjects
        items={[
          {
            href: "/projects/travel",
            menu: (
              <button onClick={onRename} role="menuitem" type="button">
                Rename
              </button>
            ),
            name: "Travel",
          },
        ]}
        more={{ href: "/projects" }}
      />,
    );

    expect(screen.getByRole("region", { name: "Projects" })).toBeTruthy();
    expect(screen.getByRole("link", { name: "Travel" }).getAttribute("href")).toBe(
      "/projects/travel",
    );
    expect(screen.getByRole("link", { name: "More" }).getAttribute("href")).toBe("/projects");

    const actions = screen.getByRole("button", { name: "More actions for Travel" });
    fireEvent.pointerDown(actions, { button: 0, ctrlKey: false, pointerType: "mouse" });
    fireEvent.click(screen.getByRole("menuitem", { name: "Rename" }));
    expect(onRename).toHaveBeenCalledTimes(1);
  });
});
