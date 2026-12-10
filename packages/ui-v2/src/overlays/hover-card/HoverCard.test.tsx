// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { HoverCard, HoverCardContent, HoverCardTrigger } from "./HoverCard";

afterEach(cleanup);

function Example({ width }: { width?: "default" | "wide" }) {
  return (
    <HoverCard closeDelay={0} openDelay={0}>
      <HoverCardTrigger asChild>
        <button type="button">Mina Chen</button>
      </HoverCardTrigger>
      <HoverCardContent width={width}>Designer and maintainer of the library.</HoverCardContent>
    </HoverCard>
  );
}

describe("HoverCard", () => {
  it("opens when the trigger is hovered and shows the preview", async () => {
    render(<Example />);
    expect(screen.queryByText("Designer and maintainer of the library.")).toBeNull();
    fireEvent.pointerEnter(screen.getByRole("button", { name: "Mina Chen" }));
    expect(await screen.findByText("Designer and maintainer of the library.")).toBeTruthy();
  });

  it("opens on keyboard focus and closes on Escape", async () => {
    render(<Example />);
    const trigger = screen.getByRole("button", { name: "Mina Chen" });
    trigger.focus();
    expect(await screen.findByText("Designer and maintainer of the library.")).toBeTruthy();
    fireEvent.keyDown(document.activeElement ?? document.body, { key: "Escape" });
    await waitFor(() =>
      expect(screen.queryByText("Designer and maintainer of the library.")).toBeNull(),
    );
  });

  it("marks the wide width and defaults to the standard width", async () => {
    const { unmount } = render(<Example width="wide" />);
    fireEvent.pointerEnter(screen.getByRole("button", { name: "Mina Chen" }));
    const content = await screen.findByText("Designer and maintainer of the library.");
    expect(content.closest("[data-slot='hover-card-content']")?.getAttribute("data-width")).toBe(
      "wide",
    );
    unmount();
    render(<Example />);
    fireEvent.pointerEnter(screen.getByRole("button", { name: "Mina Chen" }));
    const standard = await screen.findByText("Designer and maintainer of the library.");
    expect(standard.closest("[data-slot='hover-card-content']")?.getAttribute("data-width")).toBe(
      "default",
    );
  });
});
