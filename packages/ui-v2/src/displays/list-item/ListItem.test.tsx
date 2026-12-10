// @vitest-environment jsdom

import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { List } from "../list";
import { ListItem } from "./ListItem";

afterEach(cleanup);

describe("ListItem", () => {
  it("draws the disc and keeps the label as text inside a disc list", () => {
    const { container } = render(
      <List>
        <ListItem>Review your changes</ListItem>
      </List>,
    );

    expect(screen.getByText("Review your changes")).toBeTruthy();
    expect(container.querySelector('span[aria-hidden="true"]')).not.toBeNull();
  });

  it("renders as a button that fires onClick when it has a handler", () => {
    const onClick = vi.fn();
    render(
      <List>
        <ListItem onClick={onClick}>Open invoice</ListItem>
      </List>,
    );

    fireEvent.click(screen.getByRole("button", { name: "Open invoice" }));
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it("renders plain text without a button when there is no handler", () => {
    render(
      <List>
        <ListItem>Publish when ready</ListItem>
      </List>,
    );

    expect(screen.queryByRole("button")).toBeNull();
  });
});
