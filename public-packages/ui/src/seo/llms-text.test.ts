import { describe, expect, it } from "vitest";

import { createLlmsText } from "./llms-text";

describe("createLlmsText", () => {
  it("lists each section's links under the site summary", () => {
    expect(
      createLlmsText({
        sections: [
          {
            links: [
              { description: "Who we are", title: "About", url: "https://ada.example/about" },
              { title: "Work", url: "https://ada.example/work" },
            ],
            title: "Pages",
          },
          { links: [], title: "Empty" },
        ],
        summary: "Work and notes",
        title: "Ada",
      }),
    ).toBe(
      "# Ada\n\n> Work and notes\n\n## Pages\n\n- [About](https://ada.example/about): Who we are\n- [Work](https://ada.example/work)\n",
    );
  });

  it("keeps authored text on one line and out of the link syntax", () => {
    expect(
      createLlmsText({
        sections: [
          { links: [{ title: "a](x)\n## b", url: "https://ada.example" }], title: "Pages" },
        ],
        title: "Ada\n# Other",
      }),
    ).toBe("# Ada # Other\n\n## Pages\n\n- [a\\](x) ## b](https://ada.example)\n");
  });
});
