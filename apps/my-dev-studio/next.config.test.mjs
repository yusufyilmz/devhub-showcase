import { describe, expect, it } from "vitest";

import nextConfig from "./next.config.mjs";

describe("next config", () => {
  it("keeps pdfmake external on the server so its font trie stays a real file", () => {
    const configure = nextConfig.webpack;
    if (!configure) throw new Error("Next webpack hook is missing");
    const config = {
      externals: [{ name: "existing" }],
      module: { rules: [] },
      resolve: { alias: {} },
    };
    const context = {
      buildId: "test",
      config: nextConfig,
      defaultLoaders: { babel: {} },
      dev: false,
      dir: process.cwd(),
      isServer: true,
      totalPages: 1,
      webpack: {},
    };

    const result = configure(config, context);
    const externalize = result.externals[0];
    const decisions = [];
    for (const request of ["pdfmake", "pdfmake/build/vfs_fonts.js", "react"]) {
      externalize({ request }, (_error, value) => {
        decisions.push(value);
      });
    }

    expect(decisions).toEqual([
      "commonjs pdfmake",
      "commonjs pdfmake/build/vfs_fonts.js",
      undefined,
    ]);
    expect(result.externals[1]).toEqual({ name: "existing" });
  });
});
