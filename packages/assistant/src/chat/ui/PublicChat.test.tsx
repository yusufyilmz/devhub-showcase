// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { PublicChat } from "./PublicChat";

describe("Guest chat", () => {
  afterEach(() => {
    cleanup();
    vi.unstubAllGlobals();
  });
  it("answers public questions locally and offers sign-in for private actions", () => {
    const network = vi.fn();
    vi.stubGlobal("fetch", network);
    render(<PublicChat locale="en" />);
    fireEvent.change(screen.getByRole("textbox"), {
      target: { value: "How do I change theme colors?" },
    });
    fireEvent.click(screen.getByRole("button", { name: "Send message" }));
    expect(screen.getByText(/Open appearance/)).toBeTruthy();
    expect(screen.queryByText("Private Studio")).toBeNull();
    expect(screen.queryByText(/review every change/)).toBeNull();
    expect(screen.getByRole("link", { name: /Sign in/ }).getAttribute("href")).toBe("/login");
    expect(network).not.toHaveBeenCalled();
  });
});
