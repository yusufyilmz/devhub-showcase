// Builds one self-contained HTML page from the screenshot test results, so CI can
// upload it unzipped and it opens in the browser.
// Usage: node tools/dev-tools/ci/visual-report.ts <report.json> <baselines dir> <out.html>
import { existsSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";

type Attachment = { name: string; path?: string };
type Suite = {
  title: string;
  suites?: Suite[];
  specs?: {
    title: string;
    tests: { projectName: string; status: string; results: { attachments: Attachment[] }[] }[];
  }[];
};
type Baseline = { name: string; path: string };
type ReadImage = (path: string) => string | null;

const kinds = [
  ["expected", "Expected"],
  ["actual", "Actual"],
  ["diff", "Difference"],
] as const;

const escapeHtml = (text: string) =>
  text.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");

function figure(label: string, path: string, read: ReadImage) {
  const data = read(path);
  if (!data) return "";
  const alt = escapeHtml(label).replaceAll('"', "&quot;");
  return `<figure><figcaption>${alt}</figcaption><img alt="${alt}" src="data:image/png;base64,${data}"></figure>`;
}

function failures(suite: Suite, read: ReadImage): string[] {
  const own = (suite.specs ?? []).flatMap((spec) =>
    spec.tests
      .filter((test) => test.status === "unexpected" || test.status === "flaky")
      .map((test) => {
        // The latest attempt with comparison images: a flaky test's passing retry attaches none.
        const compared = test.results.findLast((result) =>
          result.attachments.some((item) => /-(expected|actual|diff)\.png$/.test(item.name)),
        );
        const attachments = compared?.attachments ?? [];
        const images = kinds.map(([kind, label]) => {
          const found = attachments.find((item) => item.name.endsWith(`-${kind}.png`));
          return found?.path ? figure(label, found.path, read) : "";
        });
        const title = escapeHtml(`[${test.projectName}] ${spec.title} (${test.status})`);
        const body = images.join("") || "<p>No screenshots. See the run log.</p>";
        return `<h3>${title}</h3><div class="row">${body}</div>`;
      }),
  );
  return [...own, ...(suite.suites ?? []).flatMap((child) => failures(child, read))];
}

export function renderPage(
  report: { suites: Suite[] } | null,
  baselines: Baseline[],
  read: ReadImage,
) {
  const failed = report?.suites.flatMap((suite) => failures(suite, read)) ?? [];
  let heading = failed.length ? `${failed.length} screenshot(s) differ` : "No differences";
  if (!report) heading = "No report was produced";
  const gallery = baselines.map(({ name, path }) => figure(name, path, read)).join("");
  return `<!doctype html>
<html lang="en">
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Visual report</title>
<style>
:root { color-scheme: light dark; font: 14px/1.5 system-ui, sans-serif; }
body { margin: 24px; }
.row { display: flex; flex-wrap: wrap; align-items: flex-start; gap: 16px; }
figure { margin: 0; flex: 1 1 280px; max-width: 480px; }
img { width: 100%; border: 1px solid #8886; }
summary { cursor: pointer; font-size: 18px; margin: 32px 0 16px; }
</style>
<h1>${heading}</h1>
${failed.join("\n")}
<details${failed.length ? "" : " open"}>
<summary>Baselines (${baselines.length})</summary>
<div class="row">${gallery}</div>
</details>
</html>
`;
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const [reportFile = "", baselineDir = "", out = "visual-report.html"] = process.argv.slice(2);
  const report = existsSync(reportFile) ? JSON.parse(readFileSync(reportFile, "utf8")) : null;
  const baselines = readdirSync(baselineDir, { encoding: "utf8", recursive: true })
    .filter((file) => file.endsWith(".png"))
    .sort()
    .map((file) => ({
      name: relative(baselineDir, join(baselineDir, file)),
      path: join(baselineDir, file),
    }));
  const read: ReadImage = (path) => (existsSync(path) ? readFileSync(path, "base64") : null);
  writeFileSync(out, renderPage(report, baselines, read));
}
