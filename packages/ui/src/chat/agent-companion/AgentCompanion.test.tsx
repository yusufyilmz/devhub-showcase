// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { AgentCompanion } from "./AgentCompanion";

describe("AgentCompanion", () => {
  afterEach(cleanup);

  it("accepts translated controls without a provider", () => {
    render(<AgentCompanion labels={{ zoomIn: "Büyüt" }} zoomControls />);
    expect(screen.getByRole("button", { name: "Büyüt" })).toBeTruthy();
    expect(screen.getByRole("button", { name: "Zoom out" })).toBeTruthy();
  });

  it("provides an unbranded assistant without a product-specific icon or label", () => {
    render(<AgentCompanion agent="neutral" onOpen={vi.fn()} placement="inline" />);
    const launcher = screen.getByRole("button", { name: "Open Assistant" });
    expect(launcher.querySelector('svg[data-agent="neutral"]')).toBeTruthy();
    expect(launcher.querySelector("circle")).toBeNull();
  });

  it("uses a real named link for a chat destination and keeps the dock controls", () => {
    render(<AgentCompanion href="/alex/chat" name="Portfolio assistant" />);
    const link = screen.getByRole("link", { name: "Portfolio assistant" });
    expect(link.getAttribute("href")).toBe("/alex/chat");
    expect(link.getAttribute("draggable")).toBe("false");
    expect(screen.getByRole("button", { name: "Resize companion" })).toBeTruthy();
  });

  it("names the assistant, opens it when pressed and shows its notice", () => {
    const onOpen = vi.fn();
    const { container } = render(
      <AgentCompanion
        agent="portfolio"
        notice={<p>Your private workspace</p>}
        onOpen={onOpen}
        placement="inline"
      />,
    );
    fireEvent.click(screen.getByRole("button", { name: "Open Portfolio assistant" }));
    expect(onOpen).toHaveBeenCalledTimes(1);
    expect(screen.getByText("Your private workspace")).toBeTruthy();
    expect(container.querySelector('[data-placement="inline"]')).toBeTruthy();
  });

  it("shows the robot itself, not a pill, with a hover label and an unread dot while a notice is open", () => {
    const { container, rerender } = render(<AgentCompanion placement="inline" />);
    const launcher = screen.getByRole("button", { name: "Open Studio assistant" });
    expect(launcher.getAttribute("data-slot")).toBe("agent-companion-launcher");
    expect(launcher.querySelector('[data-slot="agent-avatar"]')).toBeTruthy();
    expect(container.querySelector('[data-slot="agent-companion-label"]')?.textContent).toBe(
      "Studio assistant",
    );
    expect(container.querySelector('[data-slot="agent-companion-dot"]')).toBeNull();

    rerender(<AgentCompanion notice={<p>Tip</p>} placement="inline" />);
    expect(container.querySelector('[data-slot="agent-companion-dot"]')).toBeTruthy();
    expect(container.querySelector('[data-slot="agent-companion-notice"]')).toBeTruthy();
  });

  it("carries the activity so the avatar can animate it", () => {
    const { container } = render(<AgentCompanion activity="thinking" placement="inline" />);
    expect(
      container.querySelector('[data-slot="agent-companion"]')?.getAttribute("data-activity"),
    ).toBe("thinking");
  });

  it("uses the requested launcher size", () => {
    const { container } = render(<AgentCompanion placement="inline" size={60} />);
    const root = container.querySelector<HTMLElement>('[data-slot="agent-companion"]');
    expect(root?.style.getPropertyValue("--agent-launcher-size")).toBe("60px");
  });

  it("docks to the other side and resizes from the floating controls", () => {
    const { container } = render(<AgentCompanion defaultSide="right" placement="floating" />);
    const root = container.querySelector('[data-slot="agent-companion"]');
    expect(root?.getAttribute("data-side")).toBe("right");
    fireEvent.click(screen.getByRole("button", { name: "Move companion to the left" }));
    expect(root?.getAttribute("data-side")).toBe("left");
    expect(screen.getByRole("button", { name: "Resize companion" })).toBeTruthy();
  });

  it("hides the floating controls when asked and shows no controls inline", () => {
    const { rerender } = render(<AgentCompanion controls={false} placement="floating" />);
    expect(screen.queryByRole("button", { name: /Move companion/ })).toBeNull();
    rerender(<AgentCompanion placement="inline" />);
    expect(screen.queryByRole("button", { name: "Resize companion" })).toBeNull();
  });

  it("is a still picture beside a composer", () => {
    render(<AgentCompanion activity="writing" placement="composer" />);
    expect(screen.queryByRole("button")).toBeNull();
    expect(screen.getByRole("img", { name: "Studio assistant: writing" })).toBeTruthy();
  });
});
