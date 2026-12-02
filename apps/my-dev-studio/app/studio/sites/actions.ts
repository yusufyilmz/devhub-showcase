"use server";

import { notFound, redirect } from "next/navigation";

import { z } from "zod";

import { PageForgePersistenceError } from "@shared/lib/repositories/pageforge";
import { pageForgeIdSchema } from "@shared/lib/schemas/pageforge";
import {
  instantiatePageForgeTemplate,
  pageForgeStarter,
} from "@shared/lib/services/pageforge-templates";

import { requirePageForgeBuilder } from "@/services/pageforge/builder-access";
import { pagePath, sitePath, sitesPath } from "@/services/pageforge/builder-paths";
import { getPageForgeReleaseRepository } from "@/services/pageforge/get-draft-repository";

function reason(error: unknown) {
  if (error instanceof z.ZodError) return "invalid";
  if (error instanceof PageForgePersistenceError) {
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
    id = await repository.createSite(z.string().parse(form.get("handle")), {
      homePageId: null,
      language: "en",
      navigation: [],
      schemaVersion: 1,
      theme: "system",
      title: z.string().parse(form.get("title")),
    });
  } catch (error) {
    redirect(`${sitesPath}?error=${reason(error)}`);
  }
  redirect(sitePath(id));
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
    await repository.updateSiteSettings(id, {
      ...site.settings,
      footer: z.string().parse(form.get("footer")),
      homePageId: z.string().parse(form.get("homePageId")) || null,
      language: z.string().parse(form.get("language")),
      navigation,
      theme: z.enum(["system", "light", "dark"]).parse(form.get("theme")),
      title: z.string().parse(form.get("title")),
    });
  } catch (error) {
    redirect(`${sitePath(id)}?error=${reason(error)}`);
  }
  redirect(sitePath(id));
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
    );
  } catch (error) {
    const result = error instanceof PageForgePersistenceError ? reason(error) : "invalid";
    redirect(`${sitesPath}/templates?error=${result}`);
  }
  redirect(sitePath(siteId));
}

export async function addStarterPage(siteId: string, form: FormData) {
  const repository = await requirePageForgeBuilder();
  const id = pageForgeIdSchema.parse(siteId);
  const key = `${pageForgeStarter.id}@${pageForgeStarter.version}`;
  try {
    const source = z.string().parse(form.get("page"));
    const template = instantiatePageForgeTemplate({
      choices: [source],
      home: source,
      key,
      slug: z.string().parse(form.get("slug")),
      title: "Page starter",
    });
    await repository.applyTemplate(key, undefined, template, id);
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
