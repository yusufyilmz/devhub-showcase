// @vitest-environment jsdom

import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { HomeChatLauncher } from "./chat-launcher";

describe("HomeChatLauncher", () => {
  afterEach(cleanup);

  it("shows the shared chat window with the localized title and starter cards", () => {
    render(<HomeChatLauncher locale="tr" />);
    expect(
      screen.getByRole("heading", { level: 2, name: "Nereden başlamak istersin?" }),
    ).toBeTruthy();
    expect(screen.getByRole("button", { name: /Özetimi geliştir/ })).toBeTruthy();
  });

  it("fills the composer when a starter card is picked", () => {
    render(<HomeChatLauncher />);
    const starter = screen.getByRole("button", { name: /Refine my summary/ });
    fireEvent.click(starter);

    expect(screen.getByRole("textbox", { name: "Your message" })).toHaveProperty(
      "value",
      "Help me refine my professional summary.",
    );
    expect(starter.getAttribute("aria-pressed")).toBe("true");
    expect(screen.getByRole("button", { name: "Send message" }).hasAttribute("disabled")).toBe(
      false,
    );
  });
});
