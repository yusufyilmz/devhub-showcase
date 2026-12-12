// @vitest-environment jsdom

import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { ListItem } from "../list-item";
import { List } from "./List";

afterEach(cleanup);

describe("List", () => {
  it("renders items as list entries with a disc marker by default", () => {
    const { container } = render(
      <List>
        <ListItem>Add project details</ListItem>
        <ListItem>Publish when ready</ListItem>
      </List>,
    );

    expect(screen.getAllByRole("listitem")).toHaveLength(2);
    expect(container.querySelectorAll('span[aria-hidden="true"]')).toHaveLength(2);
    expect(container.querySelector("ul")?.getAttribute("data-list-density")).toBe("default");
  });

  it("drops the disc elements for a plain list style", () => {
    const { container } = render(
      <List listStyle="none">
        <ListItem>Quiet entry</ListItem>
      </List>,
    );

    expect(container.querySelectorAll('span[aria-hidden="true"]')).toHaveLength(0);
    expect(screen.getByText("Quiet entry")).toBeTruthy();
  });

  it("marks compact density and keeps the divider class", () => {
    const { container } = render(
      <List density="compact" divider>
        <ListItem>One</ListItem>
      </List>,
    );

    const list = container.querySelector("ul");
    expect(list?.getAttribute("data-list-density")).toBe("compact");
    expect(list?.classList.contains("divide-y")).toBe(true);
  });

  it("calls onClick when a clickable item is pressed", () => {
    const onClick = vi.fn();
    render(
      <List>
        <ListItem onClick={onClick}>Open details</ListItem>
      </List>,
    );

    fireEvent.click(screen.getByRole("button", { name: "Open details" }));
    expect(onClick).toHaveBeenCalledTimes(1);
  });
});
