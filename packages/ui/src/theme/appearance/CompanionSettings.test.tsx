// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { accountPreferenceSession, companionStorage } from "@shared/runtime/storage";

import { AgentCompanion } from "../../chat/agent-companion";
import { CompanionSettings } from "./CompanionSettings";

describe("companion settings", () => {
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
        <>
          <CompanionSettings />
          <AgentCompanion agent="studio" size={84} zoomControls />
        </>,
      );
      fireEvent.click(screen.getByRole("button", { name: "Zoom in" }));
      expect(companionStorage.readLayout("studio")?.size).toBe(100);
      fireEvent.click(screen.getByRole("button", { name: "Hide companion" }));
      expect(screen.queryByRole("button", { name: "Open Studio assistant" })).toBeNull();
      fireEvent.click(screen.getByRole("button", { name: "Show companion" }));
      expect(screen.getByRole("button", { name: "Open Studio assistant" })).toBeTruthy();
      expect(companionStorage.readLayout("studio")?.size).toBe(100);
    },
  );
});
