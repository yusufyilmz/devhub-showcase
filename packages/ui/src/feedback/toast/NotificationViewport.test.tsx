// @vitest-environment jsdom
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { NotificationProvider, useNotification } from "@shared/runtime/notifications";

import { NotificationViewport } from "./NotificationViewport";

function Trigger() {
  const { showError } = useNotification();
  return (
    <button onClick={() => showError("Could not save")} type="button">
      save
    </button>
  );
}

describe("NotificationViewport", () => {
  afterEach(cleanup);

  it("shows the provider's notification as a toast and dismisses it", () => {
    render(
      <NotificationProvider>
        <Trigger />
        <NotificationViewport />
      </NotificationProvider>,
    );
    expect(screen.queryByRole("alert")).toBeNull();
    act(() => screen.getByText("save").click());
    expect(screen.getByRole("alert").textContent).toContain("Could not save");
    fireEvent.click(screen.getByRole("button", { name: "Dismiss" }));
    expect(screen.queryByRole("alert")).toBeNull();
  });
});
