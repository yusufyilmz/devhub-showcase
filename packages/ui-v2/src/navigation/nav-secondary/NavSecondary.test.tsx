// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { NavSecondary } from "./NavSecondary";

describe("NavSecondary", () => {
  afterEach(cleanup);

  it("lists utility links and runs the handler of a button row", () => {
    const onSupport = vi.fn();
    render(
      <NavSecondary
        items={[
          { active: true, href: "/settings", title: "Settings" },
          { onSelect: onSupport, title: "Support" },
        ]}
      />,
    );

    expect(screen.getByRole("link", { name: "Settings" }).getAttribute("aria-current")).toBe(
      "page",
    );
    fireEvent.click(screen.getByRole("button", { name: "Support" }));
    expect(onSupport).toHaveBeenCalledTimes(1);
  });
});
