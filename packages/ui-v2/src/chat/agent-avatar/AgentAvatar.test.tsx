// @vitest-environment jsdom
import { cleanup, render } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { AgentAvatar } from "./AgentAvatar";

describe("AgentAvatar", () => {
  afterEach(cleanup);

  it("is decorative and defaults to the studio agent when idle", () => {
    const { container } = render(<AgentAvatar />);
    const svg = container.querySelector("svg");
    expect(svg?.getAttribute("aria-hidden")).toBe("true");
    expect(svg?.getAttribute("data-agent")).toBe("studio");
    expect(svg?.getAttribute("data-activity")).toBe("idle");
  });

  it("reports the chosen agent and activity for styling and tests", () => {
    const { container } = render(<AgentAvatar activity="thinking" agent="fitness" />);
    const svg = container.querySelector("svg");
    expect(svg?.getAttribute("data-agent")).toBe("fitness");
    expect(svg?.getAttribute("data-activity")).toBe("thinking");
    expect(container.querySelectorAll("circle").length).toBeGreaterThan(0);
  });

  it("draws the writing pencil only while writing", () => {
    const { container, rerender } = render(<AgentAvatar activity="writing" />);
    const writingPaths = container.querySelectorAll("path").length;
    rerender(<AgentAvatar activity="idle" />);
    expect(container.querySelectorAll("path").length).toBeLessThan(writingPaths);
  });
});
