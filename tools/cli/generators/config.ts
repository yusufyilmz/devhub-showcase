import { existsSync } from "node:fs";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";

import type { PlopTypes } from "@turbo/gen";

import { cvHelpers, renderCv } from "@shared/assistant/cv";
import { readPublicProfile, readPublishedProfile } from "@shared/lib/services/published-profile";

import { logWarn } from "../shared/logger/log.ts";

export default function generator(plop: PlopTypes.NodePlopAPI): void {
  for (const [name, helper] of Object.entries(cvHelpers)) plop.setHelper(name, helper);
  plop.setGenerator("cv", {
    actions: [
      async (answers) => {
        for (const file of ["apps/my-dev-studio/.env.local", ".env.local"]) {
          if (existsSync(file)) process.loadEnvFile(file);
        }
        const snapshot = await cvSnapshot(answers?.profileId);
        const { profile, revision } = snapshot;
        if (revision === 0)
          logWarn("No database configured; generating from the bundled development profile.");
        const template = await readFile(
          resolve("packages/assistant/templates/cv.json.hbs"),
          "utf8",
        );
        const pdf = await renderCv(profile, template, (source, data) =>
          plop.renderString(source, data),
        );
        const output = resolve(String(answers?.output || "output/cv.pdf"));
        if (!output.toLowerCase().endsWith(".pdf")) throw new Error("Choose a .pdf output path");
        if (existsSync(output))
          throw new Error(`File already exists: ${output}. Choose a new output path.`);
        await mkdir(dirname(output), { recursive: true });
        await writeFile(output, pdf, { flag: "wx" });
        return `Generated ${output} from profile revision ${revision}`;
      },
    ],
    description:
      "Generate a PDF CV from the published database profile and shared Handlebars template",
    prompts: [
      {
        default: "output/cv.pdf",
        message: "Output PDF path",
        name: "output",
        type: "input",
      },
      {
        default: "main",
        message: "Public profile ID (main for site owner)",
        name: "profileId",
        type: "input",
      },
    ],
  });
  plop.setGenerator("create-package", {
    actions: [
      {
        path: "packages/{{dashCase packageName}}/package.json",
        templateFile: "templates/package/package.json.hbs",
        type: "add",
      },
      {
        path: "packages/{{dashCase packageName}}/tsconfig.json",
        templateFile: "templates/package/tsconfig.json.hbs",
        type: "add",
      },
      {
        path: "packages/{{dashCase packageName}}/src/index.ts",
        templateFile: "templates/package/index.ts.hbs",
        type: "add",
      },
      {
        path: "packages/{{dashCase packageName}}/tsdown.config.ts",
        templateFile: "templates/package/tsdown.config.ts.hbs",
        type: "add",
      },
      {
        path: "packages/{{dashCase packageName}}/README.md",
        templateFile: "templates/package/README.md.hbs",
        type: "add",
      },
    ],
    description: "Generates a new package in the monorepo",
    prompts: [
      {
        message: "What is the name of your package?",
        name: "packageName",
        type: "input",
      },
    ],
  });
  plop.setGenerator("create-component", {
    actions: [
      {
        path: "packages/ui_old/src/core/{{kebabCase name}}.tsx",
        templateFile: "templates/component/component.hbs",
        type: "add",
      },
      {
        path: "packages/ui_old/src/core/index.ts",
        template: "export * from './{{kebabCase name}}'",
        type: "append",
      },
    ],
    description: "Adds a new react component",
    prompts: [
      {
        message: "What is the name of the component?",
        name: "name",
        type: "input",
      },
    ],
  });
}

async function cvSnapshot(value: unknown) {
  const profileId = String(value || "main");
  const snapshot =
    profileId === "main"
      ? await readPublishedProfile("cv")
      : await readPublicProfile(profileId, "cv");
  if (!snapshot) throw new Error("The requested public CV does not exist or is private.");
  return snapshot;
}
