// @vitest-environment jsdom
import type { ComponentProps } from "react";

import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { id } from "../../__mocks__/fixtures";
import { GroupFields } from "./GroupFields";

describe("Responsive content group settings", () => {
  afterEach(cleanup);

  it("resets narrow stacking independently from per-device visibility", () => {
    const group: ComponentProps<typeof GroupFields>["group"] = {
      children: [
        { body: "Kitchen", id: id(4), kind: "text" },
        { body: "Dining", id: id(5), kind: "text" },
      ],
      id: id(3),
      kind: "group",
      layout: "split",
      leftPercent: 35,
      smallScreens: "keep",
      visibility: { phone: false },
    };
    const refresh = vi.fn();
    const view = render(<GroupFields group={group} refresh={refresh} />);
    fireEvent.click(screen.getByRole("switch", { name: "Keep columns on small screens" }));
    expect(group.smallScreens).toBeUndefined();
    expect(group.visibility).toEqual({ phone: false });
    fireEvent.click(screen.getByRole("switch", { name: "Content group · Tablet" }));
    expect(group.visibility).toEqual({ phone: false, tablet: false });
    view.rerender(<GroupFields group={group} refresh={refresh} />);
    fireEvent.click(screen.getByRole("button", { name: "Show on all devices · Content group" }));
    expect(group.visibility).toBeUndefined();
    expect(group.leftPercent).toBe(35);
    expect(refresh).toHaveBeenCalledTimes(3);
  });
});
