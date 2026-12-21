import { resolve } from "node:path";

import { describe, expect, it } from "vitest";

import {
  componentEntries,
  componentStyleFiles,
  findMissingStyles,
} from "@internal/test/component-styles";

const root = resolve(import.meta.dirname, "..");
const viewDirectories = [resolve(root, "src/features"), resolve(root, "src/layout")];
const rootLayout = resolve(root, "src/app/layout.tsx");
const sharedUi = resolve(root, "../../public-packages/ui/src");
const portfolioLayoutStyles = resolve(
  root,
  "../../public-packages/ui/src/portfolio/layouts/engineer-page.css",
);
const options = {
  root,
  stylesheetFiles: [
    ...componentStyleFiles(sharedUi, ["styles/**"]),
    ...viewDirectories.flatMap((directory) => componentStyleFiles(directory)),
    portfolioLayoutStyles,
  ],
};

function fixture(contents: string) {
  return { contents, loader: "tsx" as const, resolveDir: root, sourcefile: "example-view.tsx" };
}

describe("MyDevStudio view styles", () => {
  it("reports a shared class used without its component stylesheet", async () => {
    const stdin = fixture(`
      import type { PalettePickerProps } from "@mydevstudio/ui/palette-picker";
      export function View({ label }: Pick<PalettePickerProps, "label">) {
        return <div className="palette-tile">{label}</div>;
      }
    `);

    expect(await findMissingStyles({ ...options, stdin })).toEqual([
      "example-view.tsx uses .palette-tile without loading ../../public-packages/ui/src/theme/palette-picker/palette-picker.css",
    ]);
  });

  it("counts the stylesheet loaded through a shared component export", async () => {
    const stdin = fixture(`
      import { PalettePicker } from "@mydevstudio/ui/palette-picker";
      export function View() {
        return <div className="palette-tile">
          <PalettePicker label="Theme" options={[]} value="" onChange={() => {}} />
        </div>;
      }
    `);

    expect(await findMissingStyles({ ...options, stdin })).toEqual([]);
  });

  it("reports a missing stylesheet owned by the portfolio layout", async () => {
    const contents = 'export const View = () => <div className="portfolio-inner" />;';

    expect(await findMissingStyles({ ...options, stdin: fixture(contents) })).toEqual([
      "example-view.tsx uses .portfolio-inner without loading ../../public-packages/ui/src/portfolio/layouts/engineer-page.css",
    ]);

    const styled = `import "./../../public-packages/ui/src/portfolio/layouts/engineer-page.css";\n${contents}`;
    expect(await findMissingStyles({ ...options, stdin: fixture(styled) })).toEqual([]);
  });

  it("counts styles imported by the app root layout", async () => {
    const stylesheetFiles = [
      resolve(root, "../../public-packages/ui/src/styles/foundation/document.css"),
    ];
    const stdin = fixture(
      'export const View = () => <div className="platform-page-background" />;',
    );

    expect(await findMissingStyles({ root, stdin, stylesheetFiles })).toHaveLength(1);
    expect(
      await findMissingStyles({ globalEntry: rootLayout, root, stdin, stylesheetFiles }),
    ).toEqual([]);
  });

  it("loads the custom styles used by every production view", async () => {
    expect(
      await findMissingStyles({
        ...options,
        entryPoints: viewDirectories.flatMap(componentEntries),
        globalEntry: rootLayout,
      }),
    ).toEqual([]);
  });
});
