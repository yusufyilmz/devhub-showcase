import { createHash } from "node:crypto";

import { z } from "zod";

import { PageForgeProposalModel } from "@internal/assistant/pageforge-proposal";
import { PageForgePersistenceError } from "@internal/lib/services/pageforge-drafts";
import { getPageForgeReleases } from "@internal/lib/services/pageforge-releases";
import { pageEditor } from "@internal/pageforge/pages";
import {
  acceptSectionProposal,
  blockTextNames,
  blockTexts,
  type CopyField,
  createSection,
  reviewSectionProposal,
  type SectionCommand,
  type SectionHost,
  type SectionProposal,
  sectionCapabilities,
  sectionRequestSchema,
} from "@internal/pageforge/sections";
import {
  pageForgeIdSchema as id,
  type PageForgeSectionDraft,
  pageForgeSectionDraftSchema,
} from "@internal/types/page";

import { env } from "@/env/index";
import { runStudioOperation } from "@/features/assistant/services/studio-operation";
import { premiumAiConfigured } from "@/features/billing/services/server";

import { requireWorkspace } from "../../auth/services/get-auth";
import { requirePageForgeBuilder } from "../access/builder-access";
import { openAssistantTicket, sealAssistantTicket } from "./assistant-ticket";

const ticketPurpose = "section-proposal-v1";
const scopeSchema = z.strictObject({ base: z.int().positive(), pageId: id, siteId: id });
const revision = z.int().nonnegative();
const inputSchema = z.strictObject({
  prompt: z.string().trim().min(1).max(4000),
  requestId: id,
  revision,
  selected: z
    .strictObject({
      description: z.string().max(3000).optional(),
      id,
      // One text of a text or card block, as the owner sees it saved.
      text: z
        .strictObject({ blockId: id, name: z.enum(blockTextNames), value: z.string().max(12000) })
        .optional(),
      title: z.string().max(120),
    })
    .refine(({ description, text }) => description === undefined || text === undefined)
    .optional(),
});
const receipt = z.strictObject({
  base: scopeSchema.shape.base,
  digest: z.string(),
  expires: z.int(),
  request: sectionRequestSchema,
  revision,
});
type Scope = z.output<typeof scopeSchema>;
type Copy = Awaited<ReturnType<PageForgeProposalModel["composition"]>>;
// A selection with a dot names one text: of the header, or of the block with that ID.
type Selection = "section" | `${string}.${string}`;
function isCopySelection(selection: string): selection is Selection {
  return selection === "section" || selection.includes(".");
}

function changed(): never {
  throw new PageForgePersistenceError("40001");
}

function digest({ before, after }: SectionProposal) {
  return createHash("sha256")
    .update(JSON.stringify([before, after]))
    .digest("base64url");
}

function commands(copy: Copy, selection: Selection, block?: CopyField) {
  if (block) return [block.command(copy.body)];
  if (selection === "header.description")
    return [{ fields: { header: { description: copy.body } }, type: "set" } as const];
  const result: SectionCommand[] = [{ fields: { header: { title: copy.heading } }, type: "set" }];
  if (selection === "header.title") return result;
  if (copy.body)
    result.push({
      index: 0,
      node: { body: copy.body, id: crypto.randomUUID(), kind: "text" },
      parentId: null,
      type: "insert",
    });
  if (copy.services.length)
    result.push({
      index: copy.body ? 1 : 0,
      node: {
        children: copy.services.map((item) => ({ id: crypto.randomUUID(), item, kind: "service" })),
        id: crypto.randomUUID(),
        kind: "group",
        layout: "grid",
        smallScreens: "stack",
      },
      parentId: null,
      type: "insert",
    });
  return result;
}

// Derive the target and permitted resources from the authenticated page at both boundaries.
async function context(
  scope: Scope,
  ownerId: string,
  expected: number,
  sectionId: string,
  selection: Selection,
  newPlacementId?: string,
) {
  const blockText = selection !== "section" && !selection.startsWith("header.");
  const { base, siteId, pageId } = scope;
  const drafts = await requirePageForgeBuilder();
  const [page, saved] = await Promise.all([
    drafts.readPage({ pageId, siteId }),
    drafts.readBuilderRecord({ kind: "page", recordId: pageId, siteId }),
  ]);
  if (
    !page ||
    page.revision !== base ||
    (saved?.revision ?? 0) !== expected ||
    (saved && saved.basePageRevision !== base)
  )
    changed();
  const design = saved?.record.kind === "page" ? saved.record.page : null;
  const placement = design && pageEditor.placementFor(design, sectionId);
  const source = design?.sections.find((section) => section.id === sectionId);
  if (newPlacementId ? source : !placement || !source) changed();
  const placementId = newPlacementId ?? placement?.id ?? changed();
  const section = newPlacementId
    ? createSection(sectionId)
    : pageForgeSectionDraftSchema.parse(source);
  const host: SectionHost = {
    assets: [],
    collections: [],
    commands: newPlacementId ? ["set", "insert"] : [blockText ? "update" : "set"],
    pages: [],
    target: {
      ownerId,
      pageId,
      placementId,
      revision: expected || base,
      sectionId,
      selection,
      siteId,
    },
  };
  if (!newPlacementId) {
    const [assets, pages] = await Promise.all([
      (await getPageForgeReleases()).listAssets(siteId),
      drafts.listPages(siteId),
    ]);
    host.assets = assets.filter((asset) => asset.status !== "revoked").map((asset) => asset.id);
    host.pages = pages.map((item) => item.id);
  }
  return { host, section };
}

// The owner must be asking about the text as it is saved. Returns the chosen block text, if any.
function verifySaved(
  section: PageForgeSectionDraft,
  { description, text, title }: NonNullable<z.output<typeof inputSchema>["selected"]>,
) {
  const header = section.document.header;
  if ((header?.title ?? "") !== title) changed();
  if (text) {
    const block = blockTexts(section).find(
      (item) => item.blockId === text.blockId && item.name === text.name,
    )?.field;
    if (block?.value !== text.value) changed();
    return block;
  }
  if (description !== undefined && (header?.description ?? "") !== description) changed();
  if (header?.enabled === false) changed();
  return undefined;
}

export async function proposeSectionCopy(scope: Scope, raw: unknown) {
  const key = env.SUPABASE_SERVICE_ROLE_KEY;
  if (!key || !premiumAiConfigured()) throw new Error("Assistant unavailable");
  const { revision, prompt, requestId, selected } = inputSchema.parse(raw);
  const { user, readProfile } = await requireWorkspace();
  const sectionId = selected?.id ?? crypto.randomUUID();
  const newPlacement = selected ? undefined : crypto.randomUUID();
  const description = selected?.description;
  const text = selected?.text;
  let selection: Selection = "section";
  if (text) selection = `${text.blockId}.${text.name}`;
  else if (selected) selection = description === undefined ? "header.title" : "header.description";
  const load = () =>
    context(scopeSchema.parse(scope), user.id, revision, sectionId, selection, newPlacement);
  const current = await load();
  const heading = selected ? (current.section.document.header?.title ?? "") : undefined;
  const block = selected && verifySaved(current.section, selected);
  const profile = await readProfile();
  if (!profile?.id) throw new Error("Assistant unavailable");
  const signal = AbortSignal.timeout(45_000);
  return runStudioOperation(
    { accountId: user.id, requestId, resourceId: profile.id, signal },
    async () => {
      const model = new PageForgeProposalModel();
      const saved = heading ?? "";
      let copy: Copy;
      if (block)
        copy = await model.text(
          prompt,
          { heading: saved, label: block.label, text: block.value },
          block.max,
          signal,
        );
      else if (description === undefined) copy = await model.composition(prompt, heading, signal);
      else copy = await model.intro(prompt, { description, heading: saved }, signal);
      const latest = await load();
      const proposal = reviewSectionProposal(latest.host, latest.section, {
        commands: commands(copy, selection, block),
        registryVersion: sectionCapabilities.version,
        requestId,
        schemaVersion: sectionCapabilities.schemaVersion,
        target: current.host.target,
      });
      const ticket = sealAssistantTicket(
        {
          base: scope.base,
          digest: digest(proposal),
          expires: Date.now() + 20 * 60_000,
          request: proposal.request,
          revision,
        },
        key,
        ticketPurpose,
      );
      return { ...copy, ticket };
    },
  );
}

// Acceptance only returns an editable value. The page owns history, saving and publication.
export async function acceptSectionCopy(scope: Scope, ticket: string) {
  const key = env.SUPABASE_SERVICE_ROLE_KEY;
  if (!key || typeof ticket !== "string" || ticket.length > 100_000) changed();
  const { user } = await requireWorkspace();
  const saved = receipt.safeParse(openAssistantTicket(ticket, key, ticketPurpose));
  if (!saved.success || saved.data.expires <= Date.now() || saved.data.base !== scope.base)
    changed();
  const { request, revision } = saved.data;
  const { ownerId, sectionId, placementId, selection } = request.target;
  if (
    ownerId !== user.id ||
    scope.pageId !== request.target.pageId ||
    scope.siteId !== request.target.siteId
  )
    changed();
  if (!isCopySelection(selection)) changed();
  const { host, section } = await context(
    scopeSchema.parse(scope),
    user.id,
    revision,
    sectionId,
    selection,
    selection === "section" ? placementId : undefined,
  );
  const proposal = reviewSectionProposal(host, section, request);
  if (digest(proposal) !== saved.data.digest) changed();
  return acceptSectionProposal(host, section, proposal);
}
