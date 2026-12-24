import { createHmac, randomUUID, timingSafeEqual } from "node:crypto";

import { z } from "zod";

import type { AssistantActions } from "@internal/assistant/studio/ui";
import {
  readAccountPreferenceRows,
  writeAccountPreferences,
} from "@internal/lib/services/account-preferences";
import { getPageForgeDrafts } from "@internal/lib/services/pageforge-drafts";
import { pageForgeAuthoringSlugSchema, pageForgeSectionSchema } from "@internal/types";
import type { Json } from "@internal/types/supabase";

import { readAccountBillingSummary } from "@/features/billing/services/server";

import { env } from "../../../env";
import { validAccountPreference } from "../../account/services/account-preferences-data";
import { requireWorkspace } from "../../auth/services/get-auth";
import { archiveSummary, builderChange } from "./companion-design";
import { parsePreference } from "./companion-preference";

const command = z.strictObject({
  confirm: z.boolean().optional(),
  message: z.string().trim().min(1).max(4000),
  profileId: z.string().min(1),
  ticket: z.string().max(128).optional(),
});
export type Change = {
  summary: string;
  destructive?: boolean;
  target: unknown;
  apply: (requestId: string) => Promise<unknown>;
};
export type Clarification = { question: string };

async function accountChange(message: string, owner: string): Promise<Change | undefined> {
  const data = await readAccountPreferenceRows();
  if (data?.accountId !== owner) throw new Error("Account changed");
  const prefs = Object.fromEntries(data.entries.map((row) => [row.key, row.value]));
  const change = parsePreference(message, prefs["layout:studio"]);
  if (!change) return;
  const [key, value] = change;
  if (!validAccountPreference(key, value)) throw new Error("Invalid preference");
  return {
    apply: async () => {
      if ((await writeAccountPreferences([[key, value as Json]], owner)) !== "saved")
        throw new Error("Preference unavailable");
    },
    summary: `Studio · ${message}`,
    target: [key, prefs[key], value],
  };
}

async function draftChange(message: string): Promise<Change | Clarification> {
  if (env.PAGEFORGE_BUILDER !== "true") throw new Error("Builder unavailable");
  const drafts = await getPageForgeDrafts();
  const sites = await drafts.listSites();
  const match =
    /^(add|create|rename|update|delete|remove) (page|section) (\S+?)(?:\s+#(\d+))?(?:\s+(?:to|with|titled)\s+(.+))?$/i.exec(
      message,
    );
  const example = sites[0]?.handle ?? sites[0]?.id ?? "site";
  const [verb, kind, path, number, title] = match?.slice(1) ?? [];
  const [handle, slug, extra] = path?.replace(/^\//, "").split("/") ?? [];
  const site = sites.find((row) => row.handle === handle || row.id === handle);
  if (!site || !slug || extra !== undefined)
    return {
      question: `Which site and page? Use a full command such as “Add page ${example}/about titled About” or “Delete section ${example}/about #1”.`,
    };
  const action = verb?.toLowerCase();
  const deleting = action === "delete" || action === "remove";
  const adding = action === "add" || action === "create";
  if ((!deleting && !title) || (title && title.length > 120) || (deleting && title))
    return {
      question:
        "What should the title be? Include “to” and the new title. For deletion give only the target.",
    };
  return resolveTarget(drafts, site, {
    adding,
    deleting,
    kind: kind?.toLowerCase(),
    number,
    slug,
    title,
  });
}

type Drafts = Awaited<ReturnType<typeof getPageForgeDrafts>>;
type Site = Awaited<ReturnType<Drafts["listSites"]>>[number];
export type Intent = {
  adding: boolean;
  deleting: boolean;
  kind?: string;
  slug: string;
  number?: string;
  title?: string;
};
async function resolveTarget(
  drafts: Drafts,
  site: Site,
  intent: Intent,
): Promise<Change | Clarification> {
  const { adding, slug, kind, number, title } = intent;
  const handle = site.handle ?? site.id;
  const pages = await drafts.listPages(site.id);
  const page = pages.find((row) => row.slug === slug);
  const label = `${site.settings.title} · ${handle}/${slug}`;
  if (kind?.toLowerCase() === "page") {
    if (number) return { question: "Which page? Omit the section number for page edits." };
    if (adding) {
      if (page) return { question: "That page exists. Which new page address should I use?" };
      pageForgeAuthoringSlugSchema.parse(slug);
      return {
        apply: (requestId) => drafts.managePage(site.id, "create", { requestId, slug, title }),
        summary: `${label} · Create private page “${title}”`,
        target: [site.id, slug, title],
      };
    }
  }
  if (!page) return { question: "Which page? Use an existing page address in this workspace." };
  const scope = { pageId: page.id, siteId: site.id };
  // This runs for both the preview and the signed confirmation. A saved design
  // has its own section tree and revision, even if its base is stale.
  const design = await drafts.readBuilderRecord({
    kind: "page",
    recordId: page.id,
    siteId: site.id,
  });
  const draft = await drafts.readPage(scope);
  if (!draft || draft.slug !== slug) throw new Error("Page unavailable");
  if (design !== null) {
    if (design.record.kind !== "page" || design.basePageRevision !== draft.revision)
      return {
        question: "This design is out of sync. Reconcile it in Page Builder before editing.",
      };
    return builderChange({
      base: draft.revision,
      design: design.record.page,
      drafts,
      home: site.settings.homePageId === page.id,
      intent,
      label,
      revision: design.revision,
      scope,
    });
  }
  return existingDraftChange(drafts, site, intent, page, scope, draft, label);
}

function existingDraftChange(
  drafts: Drafts,
  site: Site,
  intent: Intent,
  page: Awaited<ReturnType<Drafts["listPages"]>>[number],
  scope: { pageId: string; siteId: string },
  draft: NonNullable<Awaited<ReturnType<Drafts["readPage"]>>>,
  label: string,
): Change | Clarification {
  const { adding, deleting, slug, kind, number, title } = intent;
  const expectedRevision = draft.revision;
  const target = [scope, expectedRevision];
  const placements = draft.document.placements;
  const names = placements.map(({ sectionId }) => {
    const section = draft.sections.find((row) => row.id === sectionId)?.document;
    return section?.heading || section?.kind || "Section";
  });
  if (kind?.toLowerCase() === "page") {
    if (deleting && site.settings.homePageId === page.id)
      return { question: "Choose a replacement homepage in Studio before deleting this page." };
    const description = deleting
      ? archiveSummary(page.title, names)
      : `Rename “${page.title}” to “${title}”`;
    return {
      apply: () =>
        drafts.managePage(site.id, deleting ? "archive" : "rename", {
          expectedRevision,
          pageId: page.id,
          ...(!deleting && { slug, title }),
        }),
      destructive: deleting,
      summary: `${label} · ${description}`,
      target,
    };
  }
  if (adding) {
    if (number)
      return {
        question: "Add a new section without a number, or update an existing numbered section.",
      };
    const section = pageForgeSectionSchema.parse({
      body: "",
      heading: title,
      kind: "text",
      schemaVersion: 1,
    });
    return {
      apply: (requestId) =>
        drafts.saveEdits(
          scope,
          {
            expectedRevision,
            operations: [
              {
                index: placements.length,
                presentation: { surface: "plain", variant: "prose", width: "contained" },
                region: "main",
                section,
                type: "add",
              },
            ],
            requestId,
          },
          "companion",
        ),
      summary: `${label} · Add text section “${title}” at the end of Main`,
      target,
    };
  }
  const index = Number(number) - 1;
  const placement = placements[index];
  const before = draft.sections.find((row) => row.id === placement?.sectionId)?.document;
  if (!placement || !before)
    return {
      question: `Which section? Include its number. ${names.map((name, i) => `#${i + 1} ${name}`).join(", ")}`,
    };
  const placementId = placement.id;
  const description = deleting
    ? `Remove section #${number} “${names[index]}”`
    : `Change section #${number} heading “${names[index]}” to “${title}”`;
  const operation = deleting
    ? { placementId, type: "remove" as const }
    : {
        placementId,
        section: pageForgeSectionSchema.parse({ ...before, heading: title }),
        type: "edit" as const,
      };
  return {
    apply: (requestId) =>
      drafts.saveEdits(
        scope,
        { expectedRevision, operations: [operation], requestId },
        "companion",
      ),
    destructive: deleting,
    summary: `${label} · ${description}`,
    target: [...target, placementId],
  };
}

/** Rebuild the same owner-bound change at confirmation. No client-supplied operations. */
export const companionEdit: NonNullable<AssistantActions["edit"]> = async (value) => {
  try {
    const { message, profileId, ticket, confirm } = command.parse(value);
    const key = env.SUPABASE_SERVICE_ROLE_KEY;
    if (!key) throw new Error("Review unavailable");
    const { user, readProfile } = await requireWorkspace();
    const billing = await readAccountBillingSummary(user.id);
    if (
      billing.plan !== "pro" ||
      billing.assignedProfileId !== profileId ||
      (await readProfile())?.id !== profileId ||
      billing.usage.studio_assistant >= billing.limits.studio_assistant
    )
      return { kind: "denied" };
    const change = /^(add|create|rename|update|delete|remove) (page|section)\b/i.test(message)
      ? await draftChange(message)
      : await accountChange(message, user.id);
    if (!change) return { kind: "unknown" };
    if ("question" in change) return { kind: "clarify", summary: change.question };
    const [expires, requestId, token, extra] = ticket?.split(".") ?? [
      String(Date.now() + 600000),
      randomUUID(),
    ];
    if (
      !requestId ||
      !z.uuid().safeParse(requestId).success ||
      extra !== undefined ||
      !(Number(expires) > Date.now())
    )
      return { kind: "denied" };
    const digest = createHmac("sha256", key)
      .update("studio-companion-v1.")
      .update(
        JSON.stringify([
          user.id,
          profileId,
          message,
          expires,
          requestId,
          change.target,
          change.summary,
        ]),
      )
      .digest();
    if (!ticket && !confirm)
      return {
        destructive: !!change.destructive,
        kind: "preview",
        summary: change.summary,
        ticket: [expires, requestId, digest.toString("base64url")].join("."),
      };
    if (
      !confirm ||
      !token ||
      !/^[a-zA-Z0-9_-]{43}$/.test(token) ||
      !timingSafeEqual(digest, Buffer.from(token, "base64url"))
    )
      return { kind: "denied" };
    await change.apply(requestId);
    return { kind: "applied", summary: change.summary };
  } catch {
    return { kind: "unavailable" };
  }
};
