// @vitest-environment jsdom

import { useState } from "react";

import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { id } from "../../__mocks__/fixtures";
import { ActionFields, ItemControls, MediaFields } from "./ContentControls";

describe("Section item controls", () => {
  afterEach(cleanup);

  it("moves by item id and disables moves outside the list", () => {
    const run = vi.fn(() => true);
    const item = { answer: "Yes", id: id(1), question: "Can I book online?" };
    const { rerender } = render(<ItemControls count={2} index={0} item={item} run={run} />);
    const up = screen.getByRole("button", { name: "Move up" });
    const down = screen.getByRole("button", { name: "Move down" });
    expect(up).toHaveProperty("disabled", true);
    fireEvent.click(down);
    expect(run).toHaveBeenCalledWith([{ id: item.id, index: 1, type: "move-item" }]);
    rerender(<ItemControls count={2} index={1} item={item} run={run} />);
    expect(down).toHaveProperty("disabled", true);
    fireEvent.click(up);
    expect(run).toHaveBeenCalledWith([{ id: item.id, index: 0, type: "move-item" }]);
  });

  it("flags a revoked selection while keeping pending draft images available", () => {
    const media = { alt: "Portrait", assetId: id(2) };
    const asset = { bytes: 42, id: media.assetId, label: "Portrait" };
    const write = vi.fn();
    const { rerender } = render(
      <MediaFields assets={[{ ...asset, status: "revoked" }]} media={media} write={write} />,
    );
    expect(screen.getByRole("status")).toBeTruthy();
    rerender(
      <MediaFields assets={[{ ...asset, status: "pending" }]} media={media} write={write} />,
    );
    expect(screen.queryByRole("status")).toBeNull();
    expect(write).not.toHaveBeenCalled();
  });
});

function CardActions({ disabled = false }) {
  const [, redraw] = useState(0);
  const [action] = useState(() => ({
    destination: { type: "external" as const, url: "https://studio.test/" },
    disabled,
    id: id(1),
    kind: "button" as const,
    label: "Contact us",
  }));
  return (
    <ActionFields
      card
      items={[action]}
      ownerId={id(2)}
      refresh={() => redraw((value) => value + 1)}
      run={() => false}
    />
  );
}

describe("Card action destinations", () => {
  afterEach(cleanup);

  it("keeps an enabled action active while replacing its URL with a page anchor", () => {
    render(<CardActions />);
    const field = screen.getByRole("textbox", { name: "Destination" });
    for (const value of ["", "#", "#contact"]) fireEvent.change(field, { target: { value } });
    const toggle = screen.getByRole("switch", { name: /Enable action/ });
    expect(toggle.getAttribute("aria-checked")).toBe("true");
    fireEvent.click(toggle);
    expect(toggle.getAttribute("aria-checked")).toBe("false");
    expect(toggle).toHaveProperty("disabled", false);
    fireEvent.click(toggle);
    expect(toggle.getAttribute("aria-checked")).toBe("true");
  });

  it("allows explicit activation only after the new destination is valid", () => {
    render(<CardActions disabled />);
    const field = screen.getByRole("textbox", { name: "Destination" });
    const toggle = screen.getByRole("switch", { name: /Enable action/ });
    for (const value of ["http://studio.test/", "#bad anchor", "#"]) {
      fireEvent.change(field, { target: { value } });
      expect(toggle).toHaveProperty("disabled", true);
    }
    fireEvent.change(field, { target: { value: "#contact" } });
    expect(toggle).toHaveProperty("disabled", false);
    expect(toggle.getAttribute("aria-checked")).toBe("false");
  });
});
