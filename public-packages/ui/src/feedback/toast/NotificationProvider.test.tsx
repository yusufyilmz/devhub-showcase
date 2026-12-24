// @vitest-environment jsdom
import { act, cleanup, render, renderHook, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { NotificationProvider } from "./NotificationProvider";
import { useNotification } from "./notification-context";

function Probe() {
  const { close, notification, showWarning } = useNotification();
  return (
    <>
      <output>
        {notification.open ? `${notification.severity}:${notification.message}` : "closed"}
      </output>
      <button onClick={() => showWarning("Check the form")} type="button">
        show
      </button>
      <button onClick={close} type="button">
        close
      </button>
    </>
  );
}

describe("NotificationProvider", () => {
  afterEach(cleanup);

  it("opens and closes the notification without drawing anything itself", () => {
    render(
      <NotificationProvider>
        <Probe />
      </NotificationProvider>,
    );
    expect(screen.getByRole("status").textContent).toBe("closed");
    act(() => screen.getByText("show").click());
    expect(screen.getByRole("status").textContent).toBe("warning:Check the form");
    act(() => screen.getByText("close").click());
    expect(screen.getByRole("status").textContent).toBe("closed");
  });

  it("keeps the actions stable while the notification changes", () => {
    const { result } = renderHook(useNotification, { wrapper: NotificationProvider });
    const { close, showError, showInfo, showSuccess, showWarning } = result.current;
    act(() => showError("Request failed"));
    expect(result.current.notification.open).toBe(true);
    expect(result.current).toMatchObject({ close, showError, showInfo, showSuccess, showWarning });
  });
});
