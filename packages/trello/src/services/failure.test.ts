import { describe, expect, it } from "vitest";

import { TRELLO_ERRORS } from "../constants";
import { trelloFailure } from "./failure";

describe("trelloFailure", () => {
  it("maps a status in the error to its message", () => {
    expect(trelloFailure(new Error("401"), "Could not load").error).toBe(
      TRELLO_ERRORS.INVALID_CREDENTIALS,
    );
    expect(trelloFailure(new Error("404"), "Could not load", "No card").error).toBe("No card");
  });

  it("keeps the default message for anything else", () => {
    expect(trelloFailure("offline", "Could not load")).toEqual({
      error: "Could not load",
      message: "Could not load",
      success: false,
    });
  });
});
