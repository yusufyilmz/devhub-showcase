import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { Tooltip, TooltipContent, TooltipTrigger } from "./tooltip";

describe("Tooltip", () => {
  afterEach(cleanup);

  it("renders the title hint without a TooltipProvider above it", () => {
    render(
      <Tooltip title="New task">
        <button type="button">Add</button>
      </Tooltip>,
    );

    fireEvent.focus(screen.getByRole("button", { name: "Add" }));
    expect(screen.getByRole("tooltip").textContent).toBe("New task");
  });

  it("renders composed trigger and content without a TooltipProvider above it", () => {
    render(
      <Tooltip>
        <TooltipTrigger asChild>
          <button type="button">Mail</button>
        </TooltipTrigger>
        <TooltipContent>Send an email</TooltipContent>
      </Tooltip>,
    );

    fireEvent.focus(screen.getByRole("button", { name: "Mail" }));
    expect(screen.getByRole("tooltip").textContent).toBe("Send an email");
  });

  it("does not open the title hint when disabled", () => {
    render(
      <Tooltip disabled title="Hidden">
        <button type="button">Quiet</button>
      </Tooltip>,
    );

    fireEvent.focus(screen.getByRole("button", { name: "Quiet" }));
    expect(screen.queryByRole("tooltip")).toBeNull();
  });
});
