import { z } from "zod";

import {
  type PageForgePageContent,
  type PageForgeSettings,
  pageForgeAuthoringSlugSchema,
  pageForgeHandleSchema,
  pageForgePageContentSchema,
  pageForgePageSchema,
  pageForgeSettingsSchema,
  pageForgeSiteSchema,
} from "../../schemas/page/pageforge";
import type { Json, SupabaseDbClient } from "../../types";

export type PageForgePageScope = { siteId: string; pageId: string };
export type PageForgeDraft = PageForgePageContent & { revision: number; slug: string };

export class PageForgePersistenceError extends Error {
  constructor(public readonly code: string) {
    super("PageForge draft operation failed");
  }
}

const revisionSchema = z.strictObject({ revision: z.number().int().positive() });

const usageCount = z.object({
  limit: z.number().int().positive(),
  used: z.number().int().nonnegative(),
});
const usageSchema = z.object({
  images: usageCount,
  pages: usageCount,
  plan: z.enum(["free", "pro"]),
  sites: usageCount,
  storage: usageCount,
});
export type PageForgeUsage = z.output<typeof usageSchema>;

export class PageForgeDraftRepository {
  constructor(
    private readonly client: SupabaseDbClient,
    private readonly ownerId: string,
  ) {}

  async usage(siteId?: string) {
    const { data, error } = await this.client.rpc("pageforge_usage", { target_site: siteId });
    if (error) throw new PageForgePersistenceError(error.code);
    return data ? usageSchema.parse(data) : null;
  }

  async restorePage(siteId: string, pageId: string) {
    const { data, error } = await this.client.rpc("pageforge_restore_draft_page", {
      target_page: pageId,
      target_site: siteId,
    });
    if (error) throw new PageForgePersistenceError(error.code);
    return data;
  }

  private async allocate(requestId: string, operation: string, input: Json, draft?: Json) {
    const { data, error } = await this.client.rpc("pageforge_allocate", {
      input,
      operation,
      request_id: requestId,
      template_draft: draft,
    });
    if (error) throw new PageForgePersistenceError(error.code);
    return data;
  }

  async createSite(handle: string, settings: PageForgeSettings, requestId?: string) {
    const decoded = pageForgeSettingsSchema.parse(settings);
    if (decoded.homePageId || decoded.navigation.length)
      throw new PageForgePersistenceError("22023");
    if (requestId)
      return this.allocate(requestId, "site", {
        handle: pageForgeHandleSchema.parse(handle),
        settings: decoded,
      });
    const { data, error } = await this.client
      .from("sites")
      .insert({
        handle: pageForgeHandleSchema.parse(handle),
        owner_id: this.ownerId,
        settings: decoded,
      })
      .select("id")
      .single();
    if (error) throw new PageForgePersistenceError(error.code);
    return data.id;
  }

  async createFirstPage(title: string, slug: string, language: string, requestId: string) {
    const settings = pageForgeSettingsSchema.parse({
      homePageId: null,
      language,
      navigation: [],
      schemaVersion: 1,
      theme: "system",
      title,
    });
    const pageId = await this.allocate(requestId, "first-page", {
      settings,
      slug: pageForgeAuthoringSlugSchema.parse(slug),
      title: settings.title,
    });
    const { data, error } = await this.client
      .from("site_pages")
      .select("site_id")
      .eq("id", pageId)
      .eq("owner_id", this.ownerId)
      .single();
    if (error) throw new PageForgePersistenceError(error.code);
    return { pageId, siteId: data.site_id };
  }

  async createTitledPage(siteId: string, title: string, slug: string, requestId: string) {
    return this.allocate(requestId, "titled-page", {
      site: siteId,
      slug: pageForgeAuthoringSlugSchema.parse(slug),
      title,
    });
  }

  async claimHandle(siteId: string, handle: string) {
    const { data, error } = await this.client
      .from("sites")
      .update({ handle: pageForgeHandleSchema.parse(handle) })
      .eq("id", siteId)
      .eq("owner_id", this.ownerId)
      .is("archived_at", null)
      .select("id")
      .maybeSingle();
    if (error) throw new PageForgePersistenceError(error.code);
    if (!data) throw new PageForgePersistenceError("P0002");
  }

  async applyTemplate(
    key: string,
    handle: string | undefined,
    template: z.input<typeof pageForgeSiteSchema>,
    siteId?: string,
    request?: { id: string; selection: Json },
  ) {
    const { pages, settings } = pageForgeSiteSchema.parse(template);
    const targetHandle = handle === undefined ? "" : pageForgeHandleSchema.parse(handle);
    if (request)
      return this.allocate(
        request.id,
        "template",
        { handle: targetHandle, key, selection: request.selection, site: siteId },
        { pages, settings },
      );
    const { data, error } = await this.client.rpc("pageforge_apply_template", {
      site_settings: settings,
      target_handle: targetHandle,
      target_site: siteId,
      template_key: key,
      template_pages: pages,
    });
    if (error) throw new PageForgePersistenceError(error.code);
    return data;
  }

  async readSite(siteId: string) {
    const { data, error } = await this.client
      .from("sites")
      .select("id, handle, settings")
      .eq("id", siteId)
      .eq("owner_id", this.ownerId)
      .is("archived_at", null)
      .maybeSingle();
    if (error) throw new PageForgePersistenceError(error.code);
    return (
      data && {
        ...data,
        handle: z.string().nullable().parse(data.handle),
        settings: pageForgeSettingsSchema.parse(data.settings),
      }
    );
  }

  async updateSiteSettings(siteId: string, settings: PageForgeSettings) {
    const decoded = pageForgeSettingsSchema.parse(settings);
    if (new Set(decoded.navigation).size !== decoded.navigation.length) {
      throw new PageForgePersistenceError("22023");
    }
    const ids = new Set(decoded.navigation);
    if (decoded.homePageId) ids.add(decoded.homePageId);
    if (ids.size) {
      const pages = await this.client
        .from("site_pages")
        .select("id")
        .eq("site_id", siteId)
        .eq("owner_id", this.ownerId)
        .is("archived_at", null)
        .in("id", [...ids]);
      if (pages.error) throw new PageForgePersistenceError(pages.error.code);
      if (pages.data.length !== ids.size) throw new PageForgePersistenceError("22023");
    }
    const { data, error } = await this.client
      .from("sites")
      .update({ settings: decoded })
      .eq("id", siteId)
      .eq("owner_id", this.ownerId)
      .is("archived_at", null)
      .select("id")
      .maybeSingle();
    if (error) throw new PageForgePersistenceError(error.code);
    if (!data) throw new PageForgePersistenceError("P0002");
    return decoded;
  }

  async listSites() {
    const { data, error } = await this.client
      .from("sites")
      .select("id, handle, settings")
      .eq("owner_id", this.ownerId)
      .is("archived_at", null)
      .order("handle");
    if (error) throw new PageForgePersistenceError(error.code);
    return data.map((site) => ({
      ...site,
      handle: z.string().nullable().parse(site.handle),
      settings: pageForgeSettingsSchema.parse(site.settings),
    }));
  }

  async listPages(siteId: string, archived = false) {
    const query = this.client
      .from("site_pages")
      .select("id, slug, document")
      .eq("site_id", siteId)
      .eq("owner_id", this.ownerId)
      .order("slug");
    const { data, error } = await (archived
      ? query.not("archived_at", "is", null)
      : query.is("archived_at", null));
    if (error) throw new PageForgePersistenceError(error.code);
    return data.map(({ id, slug, document }) => ({
      id,
      slug,
      title: pageForgePageSchema.parse(document).title,
    }));
  }

  async managePage(
    siteId: string,
    operation: "create" | "rename" | "duplicate" | "archive",
    options: {
      pageId?: string;
      title?: string;
      slug?: string;
      replacementHome?: string;
      requestId?: string;
    },
  ) {
    const slug =
      options.slug === undefined ? undefined : pageForgeAuthoringSlugSchema.parse(options.slug);
    const title =
      options.title === undefined
        ? undefined
        : z.string().trim().min(1).max(120).parse(options.title);
    if (options.requestId && (operation === "create" || operation === "duplicate")) {
      return this.allocate(options.requestId, operation, {
        page: options.pageId,
        site: siteId,
        slug,
        title,
      });
    }
    const { data, error } = await this.client.rpc("manage_site_page", {
      operation,
      page_slug: slug,
      page_title: title,
      replacement_home: options.replacementHome,
      target_page: options.pageId,
      target_site: siteId,
    });
    if (error) throw new PageForgePersistenceError(error.code);
    return data;
  }

  async readPage({ siteId, pageId }: PageForgePageScope): Promise<PageForgeDraft | null> {
    const { data, error } = await this.client
      .from("site_pages")
      .select("slug, revision, document, sites!inner(archived_at), site_sections(id, document)")
      .eq("id", pageId)
      .eq("site_id", siteId)
      .eq("owner_id", this.ownerId)
      .is("archived_at", null)
      .is("sites.archived_at", null)
      .maybeSingle();
    if (error) throw new PageForgePersistenceError(error.code);
    if (!data) return null;
    const content = pageForgePageContentSchema.parse({
      document: data.document,
      sections: data.site_sections,
    });
    return { ...content, revision: data.revision, slug: data.slug };
  }

  async readRequest({ siteId, pageId }: PageForgePageScope, requestId: string) {
    const { data, error } = await this.client
      .from("site_page_revisions")
      .select("request, revision")
      .eq("site_id", siteId)
      .eq("page_id", pageId)
      .eq("owner_id", this.ownerId)
      .eq("request_id", requestId)
      .maybeSingle();
    if (error) throw new PageForgePersistenceError(error.code);
    return data;
  }

  async savePage(
    { siteId, pageId }: PageForgePageScope,
    expectedRevision: number,
    requestId: string,
    request: Json,
    content: PageForgePageContent,
  ) {
    const { data, error } = await this.client.rpc("save_site_page", {
      edit_request: request,
      edit_request_id: requestId,
      expected_revision: expectedRevision,
      next_document: content.document,
      next_sections: content.sections,
      target_page: pageId,
      target_site: siteId,
    });
    if (error) throw new PageForgePersistenceError(error.code);
    return revisionSchema.parse(data);
  }
}
