import { describe, expect, it } from "vitest";

import { skipExtraSnapshots } from "./chromatic-default-stories.ts";

describe("skipExtraSnapshots", () => {
  it("keeps the Default snapshot and skips the others", () => {
    const code = skipExtraSnapshots("export const Dark = {};\nexport const Default = {};\n");

    expect(code).toContain("Dark.parameters");
    expect(code).not.toContain("Default.parameters");
  });

  it("keeps the first story when there is no Default", () => {
    const code = skipExtraSnapshots("export const Open = {};\nexport const Closed: Story = {};\n");

    expect(code).toContain("Closed.parameters");
    expect(code).not.toContain("Open.parameters");
  });

  it("keeps the other parameters of a skipped story", () => {
    const code = skipExtraSnapshots(
      `export const Default = {};\nexport const Wide = { parameters: { layout: "x" } };\n`,
    );
    const stories = new Function(`${code.replaceAll("export ", "")}\nreturn { Wide };`)();

    expect(stories.Wide.parameters).toEqual({ chromatic: { disableSnapshot: true }, layout: "x" });
  });

  it("keeps every variants story instead of Default", () => {
    const code = skipExtraSnapshots(
      "export const Default = {};\nexport const AllVariants = {};\nexport const WordmarkAllVariants = {};\n",
    );

    expect(code).toContain("Default.parameters");
    expect(code).not.toContain("AllVariants.parameters");
  });
});
