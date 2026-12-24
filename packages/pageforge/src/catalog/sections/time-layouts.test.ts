import { describe, expect, it } from "vitest";

import { pageForgeSectionBlocks } from "@internal/types/page";

import { id } from "../../__mocks__/fixtures";
import { applySectionCommands } from "../../document/sections/commands";
import { readSection, serializeSection } from "../../document/sections/documents";
import { timeLayouts } from "./time-layouts";

const countdown = {
  completion: "Doors are open",
  target: "2030-07-12T10:00:00Z",
  timeZone: "Europe/Madrid",
};
function sample(kind: string) {
  const section = timeLayouts([]).find((entry) => entry.kind === kind)?.draft;
  if (!section) throw new Error("Missing time layout");
  return section;
}

describe("Time layouts", () => {
  it("persists only the event settings, never elapsed or remaining time", () => {
    const hero = sample("Countdown hero");
    const first = hero.document.content[0];
    if (first?.kind !== "text") throw new Error("Missing countdown");
    const changed = applySectionCommands(hero, [
      { changes: { countdown, kind: "text" }, id: first.id, type: "update" },
    ]);
    expect(readSection(serializeSection(changed)).document.content[0]).toMatchObject({
      countdown,
      id: first.id,
    });
    expect(serializeSection(changed)).not.toMatch(/"(remaining|seconds|minutes|now|days)":/);
  });

  it.each([
    { target: "0000-01-01T10:00:00Z" },
    { target: "2030-02-31T10:00:00Z" },
    { target: "2030-07-12T10:00:00" },
    { target: "2030-07-12T10:00:00+02:00" },
    { timeZone: "Moon/Base" },
    { timeZone: "+04:00" },
    { completion: " " },
    { completion: "a".repeat(121) },
    { seconds: 42 },
  ])("rejects invalid timer settings %j", (change) => {
    expect(
      pageForgeSectionBlocks.text.safeParse({
        body: "",
        countdown: { ...countdown, ...change },
        id: id(2),
        kind: "text",
      }).success,
    ).toBe(false);
  });

  it("keeps the marker on its card through reorder and can clear it", () => {
    const section = sample("Current milestone");
    const group = section.document.content[0];
    if (group?.kind !== "group") throw new Error("Missing milestones");
    const current = group.children.find((item) => item.kind === "card" && item.current);
    if (!current) throw new Error("Missing current milestone");
    const moved = applySectionCommands(section, [
      { id: current.id, index: 0, parentId: group.id, type: "move" },
    ]);
    expect(readSection(serializeSection(moved)).document.content[0]).toMatchObject({
      children: [current, expect.anything(), expect.anything()],
    });
    const cleared = applySectionCommands(moved, [
      { changes: { current: false, kind: "card" }, id: current.id, type: "update" },
    ]);
    expect(serializeSection(cleared)).not.toContain('"current":true');
  });
});
