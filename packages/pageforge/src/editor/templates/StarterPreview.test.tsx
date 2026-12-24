// @vitest-environment jsdom
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { pageForgeStarters } from "../../catalog/templates/templates";
import { StarterPreview } from "./StarterPreview";

const restaurant = pageForgeStarters.find(({ id }) => id === "restaurant-menu");

describe("StarterPreview", () => {
  afterEach(cleanup);

  it("renders the real first page of a starter and hides it from assistive technology", () => {
    if (!restaurant) throw new Error("restaurant starter missing");
    const { container } = render(<StarterPreview size="card" starter={restaurant} />);
    const preview = container.querySelector("[data-starter-preview]");
    expect(preview).not.toBeNull();
    expect(preview?.getAttribute("aria-hidden")).toBe("true");
    expect(screen.getByText("Olive & Ember")).toBeTruthy();
  });

  it("marks the device it was drawn for", () => {
    if (!restaurant) throw new Error("restaurant starter missing");
    const { container } = render(
      <StarterPreview device="phone" size="large" starter={restaurant} />,
    );
    expect(container.querySelector("[data-device='phone']")).not.toBeNull();
  });
});
