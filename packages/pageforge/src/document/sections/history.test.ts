import { describe, expect, it } from "vitest";

import { id, services } from "../../__mocks__/fixtures";
import { applySectionCommands as apply } from "./commands";
import { createHistory, recordChange, redo, undo } from "./history";

describe("Host draft history", () => {
  it("undoes a batch together and redoes the same allocated IDs", () => {
    const first = createHistory(services());
    const next = apply(first.present, [
      { id: id(2), settings: { layout: "row" }, type: "layout" },
      { id: id(3), ids: [id(5)], type: "duplicate" },
    ]);
    const changed = recordChange(first, next);
    const back = undo(changed);
    expect(back.present).toEqual(services());
    expect(redo(back).present).toEqual(next);
    const branch = recordChange(back, apply(back.present, [{ id: id(4), type: "remove" }]));
    expect(redo(branch)).toBe(branch);
    expect(undo(first)).toBe(first);
  });
  it("coalesces only the same gesture, target and field on a host page", () => {
    const a = { field: "name", gesture: "a", kind: "text" as const, target: id(1) };
    const first = createHistory({ title: "Start" }, 2);
    const second = recordChange(recordChange(first, { title: "E" }, a), { title: "Events" }, a);
    const third = recordChange(second, { title: "New" }, { ...a, target: id(2) });
    expect(undo(third).present.title).toBe("Events");
    expect(undo(undo(third)).present.title).toBe("Start");
    expect(recordChange(third, { title: "Other" }).past).toHaveLength(2);
    expect(recordChange(redo(undo(second)), { title: "More" }, a).past).toHaveLength(2);
  });
});
