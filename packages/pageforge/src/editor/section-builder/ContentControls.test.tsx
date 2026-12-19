// @vitest-environment jsdom

import { useState } from "react";

import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { id } from "../../__mocks__/fixtures";
import { ActionFields } from "./ContentControls";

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
