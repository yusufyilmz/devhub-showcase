import { existsSync } from "node:fs";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";

import type { PlopTypes } from "@turbo/gen";

import { logWarn } from "../../shared/logger/log.ts";
import { hostModule, settings } from "../host.ts";

interface CvRenderer {
  cvHelpers: Record<string, Parameters<PlopTypes.NodePlopAPI["setHelper"]>[1]>;
  renderCv: (
    profile: unknown,
    template: string,
    render: (source: string, data: Record<string, unknown>) => string,
  ) => Promise<Uint8Array>;
}

type Snapshot = { profile: unknown; revision: number } | null;
interface Profiles {
  readPublicProfile: (id: string, surface: "cv") => Promise<Snapshot>;
  readPublishedProfile: (surface: "cv") => Promise<Snapshot>;
}

export default function generator(plop: PlopTypes.NodePlopAPI): void {
  const { cvHelpers, renderCv } = hostModule<CvRenderer>("cvRenderer");
  for (const [name, helper] of Object.entries(cvHelpers)) plop.setHelper(name, helper);
  plop.setGenerator("cv", {
    actions: [
      async (answers) => {
        const templatePath = settings.generators?.cvTemplate;
        if (!templatePath) throw new Error("Configure generators.cvTemplate in repo-cli.json.");
        const host = dirname(settings.hostManifest ?? "package.json");
        for (const file of new Set([resolve(host, ".env.local"), resolve(".env.local")])) {
          if (existsSync(file)) process.loadEnvFile(file);
        }
        const snapshot = await cvSnapshot(answers?.profileId);
        const { profile, revision } = snapshot;
        if (revision === 0)
          logWarn("No database configured; generating from the bundled development profile.");
        const template = await readFile(resolve(templatePath), "utf8");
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
}

async function cvSnapshot(value: unknown) {
  const { readPublishedProfile, readPublicProfile } = hostModule<Profiles>("publishedProfiles");
  const profileId = String(value || "main");
  const snapshot =
    profileId === "main"
      ? await readPublishedProfile("cv")
      : await readPublicProfile(profileId, "cv");
  if (!snapshot) throw new Error("The requested public CV does not exist or is private.");
  return snapshot;
}
