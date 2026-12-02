import { z } from "zod";

import {
  type PageForgePageContent,
  type PageForgeSettings,
  pageForgeHandleSchema,
  pageForgePageContentSchema,
  pageForgePageSchema,
  pageForgeSettingsSchema,
  pageForgeSiteSchema,
  pageForgeSlugSchema,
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

export class PageForgeDraftRepository {
  constructor(
    private readonly client: SupabaseDbClient,
    private readonly ownerId: string,
  ) {}

  async createSite(handle: string, settings: PageForgeSettings) {
    const decoded = pageForgeSettingsSchema.parse(settings);
    if (decoded.homePageId || decoded.navigation.length)
      throw new PageForgePersistenceError("22023");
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

  async applyTemplate(
    key: string,
    handle: string | undefined,
    template: z.input<typeof pageForgeSiteSchema>,
    siteId?: string,
  ) {
    const { pages, settings } = pageForgeSiteSchema.parse(template);
    const { data, error } = await this.client.rpc("pageforge_apply_template", {
      site_settings: settings,
      target_handle: handle === undefined ? "" : pageForgeHandleSchema.parse(handle),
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
    return data && { ...data, settings: pageForgeSettingsSchema.parse(data.settings) };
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
      settings: pageForgeSettingsSchema.parse(site.settings),
    }));
  }

  async listPages(siteId: string) {
    const { data, error } = await this.client
      .from("site_pages")
      .select("id, slug, document")
      .eq("site_id", siteId)
      .eq("owner_id", this.ownerId)
      .is("archived_at", null)
      .order("slug");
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
    },
  ) {
    const { data, error } = await this.client.rpc("manage_site_page", {
      operation,
      page_slug: options.slug === undefined ? undefined : pageForgeSlugSchema.parse(options.slug),
      page_title:
        options.title === undefined
          ? undefined
          : z.string().trim().min(1).max(120).parse(options.title),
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
