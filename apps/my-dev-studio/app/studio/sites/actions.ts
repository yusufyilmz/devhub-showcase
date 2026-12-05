"use server";

import { notFound, redirect } from "next/navigation";

import { z } from "zod";

import { PageForgePersistenceError } from "@shared/lib/repositories/pageforge";
import { pageForgeAuthoringSlugSchema, pageForgeIdSchema } from "@shared/lib/schemas/pageforge";
import { instantiatePageForgeTemplate } from "@shared/lib/services/pageforge-templates";
import { logger } from "@shared/utils/logger";

import { getInterfaceLocale } from "@/services/i18n/get-interface-locale";
import { requirePageForgeBuilder } from "@/services/pageforge/builder-access";
import {
  newPagePath,
  newSitePath,
  pagePath,
  sitePath,
  sitesPath,
} from "@/services/pageforge/builder-paths";
import { getPageForgeReleaseRepository } from "@/services/pageforge/get-draft-repository";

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
  const repository = await requirePageForgeBuilder();
  let id: string;
  try {
    id = await repository.createSite(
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
  const repository = await requirePageForgeBuilder(path);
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
      const page = await repository.createTitledPage(id, name, draftSlug, requestId);
      destination = pagePath(id, page);
    } else {
      const locale = await getInterfaceLocale(path);
      const result = await repository.createFirstPage(name, draftSlug, locale, requestId);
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
  const repository = await requirePageForgeBuilder();
  const id = pageForgeIdSchema.parse(siteId);
  try {
    await repository.claimHandle(id, z.string().parse(form.get("handle")));
  } catch (error) {
    redirect(`${sitePath(id)}?error=${reason(error)}#public-handle`);
  }
  redirect(`${sitePath(id)}?handle=saved#public-handle`);
}

export async function saveSiteSettings(siteId: string, form: FormData) {
  const repository = await requirePageForgeBuilder();
  const id = pageForgeIdSchema.parse(siteId);
  try {
    const site = await repository.readSite(id);
    if (!site) notFound();
    const navigation = z
      .string()
      .parse(form.get("navigation"))
      .split(/[\s,]+/)
      .filter(Boolean);
    const language = z.string().parse(form.get("language"));
    await repository.updateSiteSettings(id, {
      ...site.settings,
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
  const repository = await requirePageForgeBuilder();
  const id = pageForgeIdSchema.parse(siteId);
  const path = `${sitePath(id)}/languages`;
  try {
    const site = await repository.readSite(id);
    if (!site) notFound();
    const sourcePageId = pageForgeIdSchema.parse(form.get("sourcePageId"));
    const pageId = form.get("pageId");
    const locale = z.enum(["en", "tr"]).parse(form.get("locale"));
    const translations = (site.settings.translations ?? []).filter(
      (item) => item.sourcePageId !== sourcePageId || item.locale !== locale,
    );
    if (pageId !== "")
      translations.push({ locale, pageId: pageForgeIdSchema.parse(pageId), sourcePageId });
    await repository.updateSiteSettings(id, { ...site.settings, translations });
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
  const repository = await requirePageForgeBuilder();
  const id = pageForgeIdSchema.parse(siteId);
  let target: string;
  try {
    const action = z.enum(["create", "rename", "duplicate", "archive"]).parse(operation);
    target = await repository.managePage(id, action, {
      pageId: pageId ? pageForgeIdSchema.parse(pageId) : undefined,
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
    const issue = reason(error);
    redirect(
      `${sitePath(id)}?error=${operation === "archive" && issue === "invalid" ? "archive" : issue}`,
    );
  }
  redirect(
    operation === "create" || operation === "duplicate" ? pagePath(id, target) : sitePath(id),
  );
}

export async function applyStarter(form: FormData) {
  const repository = await requirePageForgeBuilder();
  let siteId: string;
  try {
    const input = z
      .object({
        choices: z.array(z.string()),
        handle: z.string(),
        home: z.string(),
        key: z.string(),
        title: z.string(),
      })
      .parse({
        choices: form.getAll("page"),
        handle: form.get("handle"),
        home: form.get("home"),
        key: form.get("template"),
        title: form.get("title"),
      });
    siteId = await repository.applyTemplate(
      input.key,
      input.handle,
      instantiatePageForgeTemplate(input),
      undefined,
      { id: pageForgeIdSchema.parse(form.get("requestId")), selection: input },
    );
  } catch (error) {
    const result = error instanceof PageForgePersistenceError ? reason(error) : "invalid";
    const template = String(form.get("template")).split("@")[0] ?? "";
    redirect(`${sitesPath}/templates?error=${result}&starter=${encodeURIComponent(template)}`);
  }
  redirect(sitePath(siteId));
}

export async function addStarterPage(siteId: string, form: FormData) {
  const repository = await requirePageForgeBuilder();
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
    await repository.applyTemplate(key, undefined, template, id, {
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
  const repository = await getPageForgeReleaseRepository();
  const id = pageForgeIdSchema.parse(siteId);
  try {
    await repository.setAssetApproval(id, pageForgeIdSchema.parse(assetId), approved);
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
  const repository = await getPageForgeReleaseRepository();
  try {
    await repository.setAssetApproval(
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
  const repository = await requirePageForgeBuilder();
  try {
    await repository.restorePage(pageForgeIdSchema.parse(siteId), pageForgeIdSchema.parse(pageId));
  } catch (error) {
    redirect(`${sitePath(siteId)}?error=${reason(error)}`);
  }
  redirect(sitePath(siteId));
}
