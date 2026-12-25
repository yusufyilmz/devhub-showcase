import { resolve } from "node:path";

import { describe, expect, it } from "vitest";

import { componentEntries, componentStyleFiles, findMissingStyles } from "./component-styles";

const source = resolve(import.meta.dirname, "../../../public-packages/ui/src");
const options = { root: source, stylesheetFiles: componentStyleFiles(source, ["styles/**"]) };

describe("component stylesheet imports", () => {
  it("reports a palette class when the bundle imports only the palette helper", async () => {
    const contents = `
      import { paletteOptions } from "./theme/pickers/palette-picker/palette-options";
      export const Tile = () => <div className="palette-tile">{paletteOptions(["red"])[0].label}</div>;
    `;
    const stdin = {
      contents,
      loader: "tsx" as const,
      resolveDir: source,
      sourcefile: "example.tsx",
    };
    const missing = await findMissingStyles({ ...options, stdin });
    expect(missing).toEqual([
      "example.tsx uses .palette-tile without loading theme/pickers/palette-picker/palette-picker.css",
    ]);

    const styled = `import "./theme/pickers/palette-picker/palette-picker.css";\n${contents}`;
    expect(await findMissingStyles({ ...options, stdin: { ...stdin, contents: styled } })).toEqual(
      [],
    );
  });

  it("includes the custom styles used by each UI component", async () => {
    expect(await findMissingStyles({ ...options, entryPoints: componentEntries(source) })).toEqual(
      [],
    );
  });
});
