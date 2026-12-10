// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { ChatNote } from "./ChatNote";

describe("ChatNote", () => {
  afterEach(cleanup);

  it("shows the note without an info button when there are no details", () => {
    render(<ChatNote note="You review every change before it is saved." />);
    expect(screen.getByText("You review every change before it is saved.")).toBeTruthy();
    expect(screen.queryByRole("button")).toBeNull();
  });

  it("opens and closes the details from the info button", () => {
    render(
      <ChatNote
        details="Messages are kept for 30 days."
        note="You review every change before it is saved."
      />,
    );
    const button = screen.getByRole("button", { name: "More about this assistant" });
    expect(button.getAttribute("aria-expanded")).toBe("false");
    expect(screen.queryByText("Messages are kept for 30 days.")).toBeNull();

    fireEvent.click(button);
    expect(button.getAttribute("aria-expanded")).toBe("true");
    expect(screen.getByText("Messages are kept for 30 days.")).toBeTruthy();

    fireEvent.click(button);
    expect(screen.queryByText("Messages are kept for 30 days.")).toBeNull();
  });

  it("closes the details with Escape", () => {
    render(<ChatNote details="Sources" detailsLabel="About sources" note="Saved" />);
    const button = screen.getByRole("button", { name: "About sources" });
    fireEvent.click(button);
    fireEvent.keyDown(button, { key: "Escape" });
    expect(button.getAttribute("aria-expanded")).toBe("false");
  });
});
