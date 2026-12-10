// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { AgentCompanion } from "./AgentCompanion";

describe("AgentCompanion", () => {
  afterEach(cleanup);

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
});
