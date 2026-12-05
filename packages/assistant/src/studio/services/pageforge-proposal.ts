import { z } from "zod";

import { pageLimits, pageRegionIds } from "@shared/config";
import { env } from "@shared/env";
import {
  type PageForgeSection,
  pageForgeLayouts,
  pageForgeSectionRegistry,
  pageForgeSectionSchema,
  pageForgeSiteSchema,
} from "@shared/lib/schemas/pageforge";

import { AssistantService } from "../../chat/services/provider";

// The model proposes copy-only blocks; structured lists are authored in the editor.
const kinds = [
  "hero",
  "text",
  "cta",
] as const satisfies readonly (keyof typeof pageForgeSectionRegistry)[];
const metadata = {
  missingFacts: z.array(z.string().max(240)).max(12),
  summary: z.string().min(1).max(500),
};
const fields = {
  body: z.string().max(3000),
  heading: z.string().max(120),
  label: z.string().max(120),
};
const sectionWire = z.strictObject({ ...fields, ...metadata });
const block = z.strictObject({
  ...fields,
  kind: z.enum(kinds),
  region: z.enum(pageRegionIds),
  target: z.string().max(64),
});
const siteWire = z.strictObject({
  ...metadata,
  pages: z
    .array(
      z.strictObject({
        blocks: z.array(block).min(1).max(20),
        layout: z.enum(pageForgeLayouts),
        slug: z
          .string()
          .max(64)
          .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
        title: z.string().min(1).max(120),
      }),
    )
    .min(1)
    .max(pageLimits.pages),
  title: z.string().min(1).max(120),
});

function blockDocument(
  input: z.output<typeof block>,
  pageIds: Map<string, string>,
): PageForgeSection {
  const { body, heading, kind, label, target } = input;
  if (kind === "hero") return { body, heading, kind, schemaVersion: 1 };
  if (kind === "text") return { body, heading: heading || undefined, kind, schemaVersion: 1 };
  const pageId = pageIds.get(target);
  if (!pageId) throw new Error("Proposal action must point to a proposed page");
  return {
    destination: { pageId, type: "page" },
    heading: heading || undefined,
    kind,
    label,
    schemaVersion: 1,
  };
}

export function buildPageForgeSiteProposal(raw: unknown, limit: number) {
  const proposal = siteWire.parse(raw);
  if (proposal.pages.length > limit) throw new RangeError("Proposal exceeds page allowance");
  const pageIds = new Map(proposal.pages.map(({ slug }) => [slug, crypto.randomUUID()]));
  if (pageIds.size !== proposal.pages.length) throw new Error("Proposal repeats a page slug");
  const pages = proposal.pages.map(({ blocks, layout, slug, title }) => {
    const sections = blocks.map((entry) => ({
      document: blockDocument(entry, pageIds),
      id: crypto.randomUUID(),
    }));
    return {
      document: {
        layout,
        placements: sections.map(({ document, id }, index) => ({
          id: crypto.randomUUID(),
          presentation: {
            surface: "plain",
            variant: pageForgeSectionRegistry[document.kind][0],
            width: "contained",
          },
          region: blocks[index]?.region,
          sectionId: id,
          visible: true,
        })),
        schemaVersion: 1,
        title,
      },
      id: pageIds.get(slug),
      sections,
      slug,
    };
  });
  const draft = pageForgeSiteSchema.parse({
    pages,
    settings: {
      homePageId: pages[0]?.id,
      language: "en",
      navigation: pages.map(({ id }) => id),
      schemaVersion: 1,
      theme: "system",
      title: proposal.title,
    },
  });
  return { draft, missingFacts: proposal.missingFacts, summary: proposal.summary };
}

export function editPageForgeSectionCopy(current: PageForgeSection, raw: unknown) {
  const { missingFacts, summary, heading, body, label } = sectionWire.parse(raw);
  const section = pageForgeSectionSchema.parse(
    current.kind === "cta"
      ? { ...current, heading: heading || undefined, label }
      : { ...current, body, heading: current.kind === "text" ? heading || undefined : heading },
  );
  return { missingFacts, section, summary };
}

const system = [
  "Prepare a PageForge draft proposal. Use only facts in the supplied brief and quoted current copy.",
  "List missing facts instead of inventing names, dates, prices, guarantees, locations or testimonials.",
  "Return only content under the supplied schema. Do not include HTML, Markdown, scripts or asset URLs.",
].join(" ");

export type PageForgeTokenUsage = { inputTokens: number; outputTokens: number };

export class PageForgeProposalModel {
  constructor(
    private readonly assistant = new AssistantService(),
    private readonly report?: (usage: PageForgeTokenUsage) => void,
  ) {}

  async site(prompt: string, limit: number, signal?: AbortSignal) {
    const raw = await this.generate(
      prompt,
      `Propose up to ${limit} editable pages, homepage first. Use only registered kinds, layouts and compatible regions. Aside requires split-scroll. For a CTA copy its target page slug in target, otherwise use an empty target. Use an empty string for unused text fields.`,
      z.toJSONSchema(siteWire),
      signal,
    );
    return buildPageForgeSiteProposal(raw, limit);
  }

  async section(prompt: string, selected: PageForgeSection, signal?: AbortSignal) {
    const current = {
      body: selected.kind === "cta" ? "" : selected.body,
      heading: selected.heading,
      kind: selected.kind,
      label: selected.kind === "cta" ? selected.label : "",
    };
    const raw = await this.generate(
      JSON.stringify({ current, request: prompt }),
      "Revise the targeted copy only. Keep facts that still apply and leave unaffected text fields as supplied. Use an empty string for unused fields. The existing link destination, media and menu stay with the section.",
      z.toJSONSchema(sectionWire),
      signal,
    );
    return editPageForgeSectionCopy(selected, raw);
  }

  private async generate(
    input: string,
    instructions: string,
    schema: Record<string, unknown>,
    signal?: AbortSignal,
  ) {
    const response = await this.assistant.generate(
      "EDITOR",
      {
        input,
        instructions: `${system} ${instructions}`,
        max_output_tokens: 8000,
        model: env.OPENAI_EDITOR_MODEL || "gpt-6-luna",
        reasoning: { effort: "none" },
        store: false,
        text: { format: { name: "pageforge_proposal", schema, strict: true, type: "json_schema" } },
      },
      signal,
    );
    if (response.usage)
      this.report?.({
        inputTokens: response.usage.input_tokens,
        outputTokens: response.usage.output_tokens,
      });
    if (response.status !== "completed" || !response.output_text)
      throw new Error("Proposal incomplete");
    return JSON.parse(response.output_text) as unknown;
  }
}
