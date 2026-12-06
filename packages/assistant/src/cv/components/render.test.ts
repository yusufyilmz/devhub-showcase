import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

import { describe, expect, it } from "vitest";

import { formatPortfolioPeriod, getPortfolioCopy, languages, profile } from "@shared/config";

import { createCvDefinition } from "./definition";
import { renderCv } from "./render";

const template = readFileSync(new URL("../../../templates/cv.json.hbs", import.meta.url), "utf8");

it("renders a CV when Node cannot require ES modules", () => {
  const script = `
    const assert = require("node:assert/strict");
    const { readFileSync } = require("node:fs");
    // Load the PDF dependencies with Node directly, as the deployed route does.
    const loadJavaScript = require.extensions[".js"];
    require("tsx/cjs/api").register();
    const loadWithTsx = require.extensions[".js"];
    require.extensions[".js"] = (module, filename) => {
      const isPdfDependency = /[\\/]node_modules[\\/](pdfmake|pdfkit|fontkit)[\\/]/.test(filename);
      return (isPdfDependency ? loadJavaScript : loadWithTsx)(module, filename);
    };
    const { profile } = require("@shared/config");
    const { renderCv } = require("./src/cv/components/render.ts");
    renderCv({ ...profile, cvLayout: "ats-compact" }, readFileSync("templates/cv.json.hbs", "utf8"))
      .then((pdf) => {
        assert.ok(Buffer.isBuffer(pdf));
        assert.equal(pdf.subarray(0, 5).toString(), "%PDF-");
      });
  `;
  const result = spawnSync(
    process.execPath,
    ["--no-experimental-require-module", "--input-type=commonjs", "-e", script],
    {
      cwd: fileURLToPath(new URL("../../../", import.meta.url)),
      encoding: "utf8",
      timeout: 10_000,
    },
  );
  expect(result.error).toBeUndefined();
  expect(result.status, result.stderr).toBe(0);
});

describe("Languages", () => {
  it.each(languages)("keeps the $id dictionary complete and formats current roles", ({ id }) => {
    expect(Object.keys(getPortfolioCopy(id)).sort()).toEqual(
      Object.keys(getPortfolioCopy()).sort(),
    );
    expect(Object.values(getPortfolioCopy(id)).every((value) => value.trim())).toBe(true);
    expect(formatPortfolioPeriod("2024-12-01", null, id)).toContain(getPortfolioCopy(id).present);
    expect(formatPortfolioPeriod("2024-12-01", "2025-01-01", id)).not.toContain(
      getPortfolioCopy(id).present,
    );
  });
  for (const { id } of languages) {
    it.each(["classic", "compact", "editorial"] as const)(
      `renders a %s PDF in ${id} without translating saved content`,
      async (cvLayout) => {
        const result = createCvDefinition(
          { ...profile, cvLanguage: id, cvLayout, portfolioLanguage: "tr" },
          template,
        );
        const json = JSON.stringify(result.content);
        expect(json).toContain(getPortfolioCopy(id).cvExperience);
        expect(json).toContain(getPortfolioCopy(id).cvEducation);
        expect(json).toContain(getPortfolioCopy(id).present);
        expect(json).toContain(profile.summary);
        const pdf = await renderCv({ ...profile, cvLanguage: id, cvLayout }, template);
        expect(pdf.subarray(0, 5).toString()).toBe("%PDF-");
      },
    );
  }
});
