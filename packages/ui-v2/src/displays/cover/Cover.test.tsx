// @vitest-environment jsdom

import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { Cover } from "./Cover";

describe("Cover", () => {
  afterEach(cleanup);

  it("shows the name as the heading and initials when there is no avatar", () => {
    const { container } = render(<Cover name="Alex Rivera" />);

    expect(screen.getByRole("heading", { level: 1, name: "Alex Rivera" })).toBeTruthy();
    expect(container.textContent).toContain("AR");
  });

  it("offers the change-cover action only to the owner", () => {
    const onChangeCover = vi.fn();
    const { rerender } = render(
      <Cover name="Alex Rivera" onChangeCover={onChangeCover} viewer="owner" />,
    );

    fireEvent.click(screen.getByRole("button", { name: "Change cover" }));
    expect(onChangeCover).toHaveBeenCalledOnce();

    rerender(<Cover name="Alex Rivera" onChangeCover={onChangeCover} viewer="visitor" />);
    expect(screen.queryByRole("button", { name: "Change cover" })).toBeNull();
  });

  it("renders visitor actions beside the name", () => {
    render(<Cover actions={<button type="button">Connect</button>} name="Alex Rivera" />);

    expect(screen.getByRole("button", { name: "Connect" })).toBeTruthy();
  });

  it("uses the avatar image and alt text when one is supplied", () => {
    const { container } = render(
      <Cover avatarSrc="/avatar.png" name="Alex Rivera" viewport="mobile" />,
    );

    expect(container.querySelector('img[src="/avatar.png"]')?.getAttribute("alt")).toBe(
      "Alex Rivera",
    );
    expect(container.querySelector('[data-viewport="mobile"]')).toBeTruthy();
  });
});
