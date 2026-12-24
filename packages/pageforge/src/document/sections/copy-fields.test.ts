import { describe, expect, it } from "vitest";

import { services } from "../../__mocks__/fixtures";
import { applySectionCommands, sectionTextFields } from "./index";

describe("sectionTextFields", () => {
  it("edits the header and a card through the returned commands", () => {
    const section = services();
    const fields = sectionTextFields(section);
    const title = fields.find((item) => item.scope === "header" && item.field.label === "Heading")!;
    const card = fields.find((item) => item.scope !== "header" && item.field.label === "Title")!;

    const next = applySectionCommands(section, [
      title.field.command("New heading"),
      card.field.command("New service"),
    ]);

    expect(next.document.header?.title).toBe("New heading");
    expect(sectionTextFields(next).map((item) => item.field.value)).toContain("New service");
  });

  it("leaves out hidden header text and text filled from a collection", () => {
    const section = services();
    if (section.document.kind !== "composition") throw new Error("Expected a composition");
    section.document.header = { enabled: false, title: "Hidden" };
    section.document.content = [
      {
        binding: {
          collection: "10000000-0000-4000-8000-000000000090",
          entry: "10000000-0000-4000-8000-000000000091",
          field: "title",
          kind: "post",
        },
        body: "From a collection",
        heading: "Own heading",
        id: "10000000-0000-4000-8000-000000000092",
        kind: "text",
      },
    ] as typeof section.document.content;

    expect(sectionTextFields(section).map((item) => item.field.value)).toEqual(["Own heading"]);
  });
});
