// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { accountPreferenceSession, companionStorage } from "@internal/runtime/storage";
import { AgentCompanion } from "@mydevstudio/ui/agent-companion";
import { CompanionSettings } from "@mydevstudio/ui/appearance";

import { UiPreferences } from "./UiPreferences";

describe("UiPreferences companion settings", () => {
  afterEach(() => {
    cleanup();
    accountPreferenceSession.load(undefined);
    localStorage.clear();
  });
  it.each([true, false])(
    "updates the dock and restores it in the same tab, signed in %s",
    (signed) => {
      if (signed) accountPreferenceSession.load({});
      render(
        <UiPreferences>
          <CompanionSettings />
          <AgentCompanion agent="studio" zoomControls />
        </UiPreferences>,
      );
      expect(screen.getByRole("status").textContent).toBe("60 px");
      fireEvent.click(screen.getByRole("button", { name: "Zoom in" }));
      expect(screen.getByRole("status").textContent).toBe("76 px");
      fireEvent.click(screen.getByRole("button", { name: "Hide companion" }));
      expect(screen.queryByRole("button", { name: "Open Studio assistant" })).toBeNull();
      fireEvent.click(screen.getByRole("button", { name: "Show companion" }));
      expect(screen.getByRole("button", { name: "Open Studio assistant" })).toBeTruthy();
      expect(companionStorage.readLayout("studio")?.size).toBe(76);
    },
  );

  it("uses a saved size even when it matches the previous default", () => {
    companionStorage.writeLayout("studio", { size: 84, x: 0, y: 1 });
    render(
      <UiPreferences>
        <CompanionSettings />
        <AgentCompanion agent="studio" zoomControls />
      </UiPreferences>,
    );
    expect(screen.getByRole("status").textContent).toBe("84 px");
    fireEvent.click(screen.getByRole("button", { name: "Zoom in" }));
    expect(screen.getByRole("status").textContent).toBe("100 px");
  });
});
