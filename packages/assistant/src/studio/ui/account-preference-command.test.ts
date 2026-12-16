import { describe, expect, it } from "vitest";

import { isWorkspaceCommand } from "./account-preference-command";

describe("Studio assistant preference commands", () => {
  it.each([
    "Switch to dark theme",
    "Move companion right",
    "Resize companion 100",
    "Disable companion tips",
    "Set language tr",
    "Set brand color teal",
    "Rename page alex/about to Work",
    "Delete section alex/work #1",
  ])("routes %s to server review before changing anything", (command) => {
    expect(isWorkspaceCommand(command)).toBe(true);
  });
  it.each(["How do I add a page?", "Change my title", "Show my work"])(
    "keeps %s in conversation",
    (message) => {
      expect(isWorkspaceCommand(message)).toBe(false);
    },
  );
});
