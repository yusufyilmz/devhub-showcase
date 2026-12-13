// @vitest-environment jsdom

import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { ChatWindow } from "./ChatWindow";

const composer = { onChange: vi.fn(), onSubmit: vi.fn(), value: "" };
const starters = [{ detail: "Find words.", icon: "pen" as const, prompt: "Help", title: "Refine" }];

describe("ChatWindow", () => {
  afterEach(cleanup);

  it("shows the intro, starters and note before the conversation starts", () => {
    render(
      <ChatWindow
        composer={composer}
        eyebrow="Studio Assistant"
        headingId="chat-intro"
        note="Nothing is published."
        starters={starters}
        title="Where would you"
        titleAccent={<em>like to start?</em>}
      />,
    );
    const heading = screen.getByRole("heading", {
      level: 1,
      name: "Where would you like to start?",
    });
    expect(heading.id).toBe("chat-intro");
    expect(heading.getAttribute("data-heading-variant")).toBe("theme-accent");
    expect(screen.getByRole("heading", { name: "Or try a starter" })).toBeTruthy();
    expect(screen.getByText("Nothing is published.")).toBeTruthy();
    expect(screen.getByRole("textbox", { name: "Your message" }).getAttribute("rows")).toBe("2");
  });

  it("swaps the intro and starters for the conversation once started", () => {
    render(
      <ChatWindow composer={composer} started starters={starters} title="Where would you">
        <p>Thread</p>
      </ChatWindow>,
    );
    expect(screen.getByText("Thread")).toBeTruthy();
    expect(screen.queryByRole("heading", { name: /Where would you/ })).toBeNull();
    expect(screen.queryByRole("button", { name: /Refine/ })).toBeNull();
  });
});
