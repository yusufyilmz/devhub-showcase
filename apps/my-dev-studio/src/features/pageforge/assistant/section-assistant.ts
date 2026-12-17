import { createHash } from "node:crypto";

import { z } from "zod";

import { PageForgeProposalModel } from "@shared/assistant/pageforge-proposal";
import { premiumAiConfigured, runBilledOperation } from "@shared/billing/server";
import { PageForgePersistenceError } from "@shared/lib/services/pageforge-drafts";
import { getPageForgeReleases } from "@shared/lib/services/pageforge-releases";
import { allowStudioAssistant } from "@shared/lib/services/rate-limits";
import { pageEditor } from "@shared/pageforge/pages";
import {
  acceptSectionProposal,
  createSection,
  reviewSectionProposal,
  type SectionCommand,
  type SectionHost,
  type SectionProposal,
  sectionCapabilities,
  sectionRequestSchema,
} from "@shared/pageforge/sections";
import { pageForgeIdSchema as id, pageForgeSectionDraftSchema } from "@shared/types/page";

import { env } from "@/env";
import { requireWorkspace } from "@/features/auth/get-auth";

import { requirePageForgeBuilder } from "../access/builder-access";
import { openAssistantTicket, sealAssistantTicket } from "./assistant-ticket";

const ticketPurpose = "section-proposal-v1";
const scopeSchema = z.strictObject({ base: z.int().positive(), pageId: id, siteId: id });
const revision = z.int().nonnegative();
const inputSchema = z.strictObject({
  prompt: z.string().trim().min(1).max(4000),
  requestId: id,
  revision,
  selected: z.strictObject({ id, title: z.string().max(120) }).optional(),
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

function changed(): never {
  throw new PageForgePersistenceError("40001");
}

function digest({ before, after }: SectionProposal) {
  return createHash("sha256")
    .update(JSON.stringify([before, after]))
    .digest("base64url");
}

function commands(copy: Copy, edit: boolean) {
  const result: SectionCommand[] = [{ fields: { header: { title: copy.heading } }, type: "set" }];
  if (edit) return result;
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
  newPlacementId?: string,
) {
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
    commands: newPlacementId ? ["set", "insert"] : ["set"],
    pages: [],
    target: {
      ownerId,
      pageId,
      placementId,
      revision: expected || base,
      sectionId,
      selection: newPlacementId ? "section" : "header.title",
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

export async function proposeSectionCopy(scope: Scope, raw: unknown) {
  const key = env.SUPABASE_SERVICE_ROLE_KEY;
  if (!key || !premiumAiConfigured()) throw new Error("Assistant unavailable");
  const { revision, prompt, requestId, selected } = inputSchema.parse(raw);
  const { user, readProfile } = await requireWorkspace();
  const sectionId = selected?.id ?? crypto.randomUUID();
  const newPlacement = selected ? undefined : crypto.randomUUID();
  const load = () => context(scopeSchema.parse(scope), user.id, revision, sectionId, newPlacement);
  const current = await load();
  const heading = selected ? (current.section.document.header?.title ?? "") : undefined;
  if (
    selected &&
    (heading !== selected.title || current.section.document.header?.enabled === false)
  )
    changed();
  const profile = await readProfile();
  if (!profile?.id || !(await allowStudioAssistant(user.id)))
    throw new Error("Assistant unavailable");
  const signal = AbortSignal.timeout(45_000);
  return runBilledOperation(
    { accountId: user.id, feature: "studio_assistant", profileId: profile.id, requestId, signal },
    async () => {
      const copy = await new PageForgeProposalModel().composition(prompt, heading, signal);
      const latest = await load();
      const proposal = reviewSectionProposal(latest.host, latest.section, {
        commands: commands(copy, !!selected),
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
  const { host, section } = await context(
    scopeSchema.parse(scope),
    user.id,
    revision,
    sectionId,
    selection === "section" ? placementId : undefined,
  );
  const proposal = reviewSectionProposal(host, section, request);
  if (digest(proposal) !== saved.data.digest) changed();
  return acceptSectionProposal(host, section, proposal);
}
