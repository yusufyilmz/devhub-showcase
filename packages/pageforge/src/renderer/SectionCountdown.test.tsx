// @vitest-environment jsdom
import { cleanup, render } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { timeLayouts } from "../catalog/sections/time-layouts";
import { ComposedSection } from "./ComposedSection";

describe("Timed sections", () => {
  afterEach(cleanup);
  it("uses only the first current marker even after duplicating a selected card", () => {
    const section = timeLayouts([]).find((entry) => entry.kind === "Current milestone")?.draft;
    if (!section) throw new Error("Missing milestone");
    const group = section.document.content[0];
    if (group?.kind !== "group") throw new Error("Missing group");
    const duplicate = group.children.at(-1);
    if (duplicate?.kind !== "card") throw new Error("Missing card");
    duplicate.current = true;
    const { container } = render(
      <ComposedSection
        assetUrl={() => ""}
        hrefForPage={() => undefined}
        section={section}
        width="contained"
      />,
    );
    expect(container.querySelectorAll('li[aria-current="step"]')).toHaveLength(1);
    expect(container.querySelector("li[aria-current]")?.textContent).toContain("Prototype");
  });
});
