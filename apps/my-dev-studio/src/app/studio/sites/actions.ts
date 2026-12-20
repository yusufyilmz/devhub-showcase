"use server";

import { notFound, redirect } from "next/navigation";

import { z } from "zod";

import { PageForgePersistenceError } from "@internal/lib/services/pageforge-drafts";
import { getPageForgeReleases } from "@internal/lib/services/pageforge-releases";
import {
  instantiatePageForgeTemplate,
  pageForgeStarters,
  pageForgeTemplateKey,
} from "@internal/pageforge/templates";
import type { StarterApplyIssue } from "@internal/pageforge/templates/ui";
import {
  pageForgeAuthoringSlugSchema,
  pageForgeHandleSchema,
  pageForgeIdSchema,
} from "@internal/types";
import { pageForgeSiteAppearanceSchema } from "@internal/types/page";
import { logger } from "@internal/utils/logger";

import { requirePageForgeBuilder } from "@/features/pageforge/access/builder-access";
import {
  newPagePath,
  newSitePath,
  pagePath,
  sitePath,
  sitesPath,
} from "@/features/pageforge/routes";
import { getInterfaceLocale } from "@/lib/i18n/get-interface-locale";

function reason(error: unknown) {
  if (error instanceof z.ZodError) return "invalid";
  if (error instanceof PageForgePersistenceError) {
    if (error.code === "PFG02") return "paused";
    if (error.code === "PFG01") {
      logger.info("PageForge quota reached");
      return "capacity";
    }
    if (error.code === "23505") return "duplicate";
    if (error.code === "P0002") notFound();
    if (error.code === "22023" || error.code === "23514" || error.code === "23502")
      return "invalid";
  }
  throw error;
}

export async function createSite(form: FormData) {
  const drafts = await requirePageForgeBuilder();
  let id: string;
  try {
    id = await drafts.createSite(
      z.string().parse(form.get("handle")),
      {
        homePageId: null,
        language: "en",
        navigation: [],
        schemaVersion: 1,
        theme: "system",
        title: z.string().parse(form.get("title")),
      },
      pageForgeIdSchema.parse(form.get("requestId")),
    );
  } catch (error) {
    redirect(`${sitesPath}?error=${reason(error)}`);
  }
  redirect(sitePath(id));
}

export async function createPageFromTitle(
  siteId: string | null,
  _previous: { error?: string; title: string },
  form: FormData,
) {
  const path = siteId ? newPagePath(siteId) : newSitePath;
  const drafts = await requirePageForgeBuilder(path);
  const input = form.get("title");
  const title = typeof input === "string" ? input.slice(0, 120) : "";
  let destination: string;
  try {
    const name = z.string().trim().min(1).max(120).parse(input);
    const requestId = pageForgeIdSchema.parse(form.get("requestId"));
    const slug = name
      .toLowerCase()
      .replaceAll("ı", "i")
      .normalize("NFKD")
      .replace(/\p{Mark}/gu, "")
      .replace(/[^a-z0-9]+/g, "-")
      .slice(0, 52)
      .replace(/^-|-$/g, "");
    const draftSlug = pageForgeAuthoringSlugSchema.safeParse(slug).success
      ? slug
      : `page-${requestId.slice(0, 8)}`;
    if (siteId) {
      const id = pageForgeIdSchema.parse(siteId);
      const page = await drafts.createTitledPage(id, name, draftSlug, requestId);
      destination = pagePath(id, page);
    } else {
      const locale = await getInterfaceLocale(path);
      const result = await drafts.createFirstPage(name, draftSlug, locale, requestId);
      destination = pagePath(result.siteId, result.pageId);
    }
  } catch (error) {
    if (!(error instanceof z.ZodError) && !(error instanceof PageForgePersistenceError))
      throw error;
    if (
      error instanceof PageForgePersistenceError &&
      !["PFG01", "PFG02", "23505", "P0002", "22023", "23514", "23502"].includes(error.code)
    ) {
      logger.warn("PageForge could not create a draft");
      return { error: "save", title };
    }
    return { error: reason(error), title };
  }
  redirect(destination);
}

export async function claimSiteHandle(siteId: string, form: FormData) {
  const drafts = await requirePageForgeBuilder();
  const id = pageForgeIdSchema.parse(siteId);
  try {
    await drafts.claimHandle(id, z.string().parse(form.get("handle")));
  } catch (error) {
    redirect(`${sitePath(id)}?error=${reason(error)}#public-handle`);
  }
  redirect(`${sitePath(id)}?handle=saved#public-handle`);
}

const appearanceField = z
  .string()
  .max(8192)
  .transform((raw, ctx) => {
    try {
      return JSON.parse(raw) as unknown;
    } catch {
      ctx.addIssue({ code: "custom", message: "Invalid appearance settings" });
      return z.NEVER;
    }
  })
  .pipe(pageForgeSiteAppearanceSchema);

export async function saveSiteSettings(siteId: string, form: FormData) {
  const drafts = await requirePageForgeBuilder();
  const id = pageForgeIdSchema.parse(siteId);
  try {
    const site = await drafts.readSite(id);
    if (!site) notFound();
    const navigation = z
      .string()
      .parse(form.get("navigation"))
      .split(/[\s,]+/)
      .filter(Boolean);
    const language = z.string().parse(form.get("language"));
    const raw = form.get("appearance");
    const appearance = raw === null ? site.settings.appearance : appearanceField.parse(raw);
    await drafts.updateSiteSettings(id, {
      ...site.settings,
      appearance: appearance && Object.keys(appearance).length ? appearance : undefined,
      footer: z.string().parse(form.get("footer")),
      homePageId: z.string().parse(form.get("homePageId")) || null,
      language,
      navigation,
      theme: z.enum(["system", "light", "dark"]).parse(form.get("theme")),
      title: z.string().parse(form.get("title")),
    });
  } catch (error) {
    redirect(`${sitePath(id)}?error=${reason(error)}`);
  }
  redirect(sitePath(id));
}

export async function saveSiteTranslations(siteId: string, form: FormData) {
  const drafts = await requirePageForgeBuilder();
  const id = pageForgeIdSchema.parse(siteId);
  const path = `${sitePath(id)}/languages`;
  try {
    const site = await drafts.readSite(id);
    if (!site) notFound();
    const sourcePageId = pageForgeIdSchema.parse(form.get("sourcePageId"));
    const pageId = form.get("pageId");
    const locale = z.enum(["en", "tr"]).parse(form.get("locale"));
    const translations = (site.settings.translations ?? []).filter(
      (item) => item.sourcePageId !== sourcePageId || item.locale !== locale,
    );
    if (pageId !== "")
      translations.push({ locale, pageId: pageForgeIdSchema.parse(pageId), sourcePageId });
    await drafts.updateSiteSettings(id, { ...site.settings, translations });
  } catch (error) {
    redirect(`${path}?error=${reason(error)}`);
  }
  redirect(`${path}?saved=1`);
}

export async function manageSitePage(
  siteId: string,
  operation: "create" | "rename" | "duplicate" | "archive",
  pageId: string | undefined,
  form: FormData,
) {
  const drafts = await requirePageForgeBuilder();
  const id = pageForgeIdSchema.parse(siteId);
  let target: string;
  try {
    const action = z.enum(["create", "rename", "duplicate", "archive"]).parse(operation);
    const recordId = action === "create" ? undefined : pageForgeIdSchema.parse(pageId);
    // A rename must update the saved design and its base page in one transaction.
    let expectedRevision: number | undefined;
    let expectedBuilderRevision: number | undefined;
    if (action === "rename" && recordId) {
      const [page, design] = await Promise.all([
        drafts.readPreview({ pageId: recordId, siteId: id }),
        drafts.readBuilderRecord({ kind: "page", recordId, siteId: id }),
      ]);
      if (!page) notFound();
      expectedRevision = page.revision;
      expectedBuilderRevision = design?.revision;
    }
    target = await drafts.managePage(id, action, {
      expectedBuilderRevision,
      expectedRevision,
      pageId: recordId,
      requestId:
        action === "create" || action === "duplicate"
          ? pageForgeIdSchema.parse(form.get("requestId"))
          : undefined,
      ...(action === "archive"
        ? {
            replacementHome: form.get("replacementHome")
              ? pageForgeIdSchema.parse(form.get("replacementHome"))
              : undefined,
          }
        : {
            slug: z.string().parse(form.get("slug")),
            title: z.string().parse(form.get("title")),
          }),
    });
  } catch (error) {
    if (
      operation === "rename" &&
      pageId &&
      error instanceof PageForgePersistenceError &&
      error.code === "40001"
    )
      redirect(pagePath(id, pageId));
    const issue = reason(error);
    redirect(
      `${sitePath(id)}?error=${operation === "archive" && issue === "invalid" ? "archive" : issue}`,
    );
  }
  redirect(
    operation === "create" || operation === "duplicate" ? pagePath(id, target) : sitePath(id),
  );
}

const starterPersistenceIssues: Readonly<Record<string, StarterApplyIssue>> = {
  "23505": "duplicate",
  PFG01: "capacity",
  PFG02: "paused",
};

export async function applyStarter(
  key: string,
  _previous: StarterApplyIssue | null,
  form: FormData,
): Promise<StarterApplyIssue> {
  const drafts = await requirePageForgeBuilder();
  if (!pageForgeStarters.some((starter) => pageForgeTemplateKey(starter) === key)) return "starter";

  const title = z.string().trim().min(1).max(120).safeParse(form.get("title"));
  if (!title.success) return "title";
  const handle = pageForgeHandleSchema.safeParse(form.get("handle"));
  if (!handle.success) return "handle";
  const pages = z
    .object({ choices: z.array(z.string()).min(1).max(50), home: z.string() })
    .safeParse({ choices: form.getAll("page"), home: form.get("home") });
  if (!pages.success) return "pages";
  const id = pageForgeIdSchema.safeParse(form.get("requestId"));
  if (!id.success) return "save";

  const selection = { ...pages.data, handle: handle.data, key, title: title.data };
  let template: ReturnType<typeof instantiatePageForgeTemplate>;
  try {
    template = instantiatePageForgeTemplate(selection);
  } catch {
    return "pages";
  }

  let siteId: string;
  try {
    siteId = await drafts.applyTemplate(key, handle.data, template, undefined, {
      id: id.data,
      selection,
    });
  } catch (error) {
    if (
      error instanceof PageForgePersistenceError &&
      Object.hasOwn(starterPersistenceIssues, error.code)
    )
      return starterPersistenceIssues[error.code] ?? "save";
    return "save";
  }
  const saved = pageForgeIdSchema.safeParse(siteId);
  if (!saved.success) return "save";
  if (selection.choices.length === 1) {
    // Retries can return a previously created site with different IDs than this invocation generated.
    // The creation succeeded even if the follow-up read fails. Keep the site accessible.
    const persisted = await drafts.listPages(saved.data).catch(() => []);
    if (persisted.length === 1 && persisted[0]) redirect(pagePath(saved.data, persisted[0].id));
  }
  redirect(sitePath(saved.data));
}

export async function addStarterPage(siteId: string, form: FormData) {
  const drafts = await requirePageForgeBuilder();
  const id = pageForgeIdSchema.parse(siteId);
  try {
    const [key, source] = z
      .tuple([z.string().min(1), z.string().min(1)])
      .parse(z.string().parse(form.get("page")).split("/"));
    const template = instantiatePageForgeTemplate({
      choices: [source],
      home: source,
      key,
      slug: z.string().parse(form.get("slug")),
      title: "Page starter",
    });
    await drafts.applyTemplate(key, undefined, template, id, {
      id: pageForgeIdSchema.parse(form.get("requestId")),
      selection: { slug: form.get("slug") as string, source },
    });
  } catch (error) {
    const result = error instanceof PageForgePersistenceError ? reason(error) : "invalid";
    redirect(`${sitePath(id)}?error=${result}`);
  }
  redirect(sitePath(id));
}

export async function changeImageApproval(
  siteId: string,
  assetId: string,
  approved: boolean,
  _form: FormData,
) {
  await requirePageForgeBuilder();
  const releases = await getPageForgeReleases();
  const id = pageForgeIdSchema.parse(siteId);
  try {
    await releases.setAssetApproval(id, pageForgeIdSchema.parse(assetId), approved);
  } catch (error) {
    redirect(`${sitePath(id)}?error=${reason(error)}#images`);
  }
  redirect(`${sitePath(id)}#images`);
}

/** Approve or revoke a site image from the page editor without leaving it. */
export async function setEditorImageApproval(
  siteId: string,
  assetId: string,
  approved: boolean,
): Promise<{ ok: true } | { ok: false; error: string }> {
  await requirePageForgeBuilder();
  const releases = await getPageForgeReleases();
  try {
    await releases.setAssetApproval(
      pageForgeIdSchema.parse(siteId),
      pageForgeIdSchema.parse(assetId),
      approved,
    );
    return { ok: true };
  } catch (error) {
    return { error: reason(error), ok: false };
  }
}

export async function restoreDraftPage(siteId: string, pageId: string) {
  const drafts = await requirePageForgeBuilder();
  try {
    await drafts.restorePage(pageForgeIdSchema.parse(siteId), pageForgeIdSchema.parse(pageId));
  } catch (error) {
    redirect(`${sitePath(siteId)}?error=${reason(error)}`);
  }
  redirect(sitePath(siteId));
}
