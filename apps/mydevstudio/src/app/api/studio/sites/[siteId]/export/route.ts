import { notFound } from "next/navigation";

import { createPageForgeTransfer, pageForgeTransferByteLimit } from "@internal/pageforge/transfer";
import { pageForgeIdSchema } from "@internal/types";
import { sameOrigin } from "@mydevstudio/services/auth";

import {
  ExportTooLarge,
  exportSiteResources,
  MissingExportImage,
} from "@/features/pageforge/site-builder/export-resources";

import { requirePageForgeBuilder } from "../../../../../../features/pageforge/access/builder-access";

const noStore = { "Cache-Control": "private, no-store" };

function exportFailure(error: unknown) {
  if (error instanceof ExportTooLarge)
    return Response.json(
      { error: "The file exceeds 3.9 MB. Reduce the site content and try again." },
      { headers: noStore, status: 413 },
    );
  if (error instanceof MissingExportImage)
    return Response.json(
      { error: "A linked image is unavailable. Check your site images before downloading." },
      { headers: noStore, status: 409 },
    );
  return Response.json(
    {
      error:
        "Could not export the saved designs. Check the site links and retry from site settings.",
    },
    { headers: noStore, status: 503 },
  );
}

type Context = { params: Promise<{ siteId: string }> };

async function download(context: Context, includesContent: boolean) {
  const drafts = await requirePageForgeBuilder();
  const scope = pageForgeIdSchema.safeParse((await context.params).siteId);
  if (!scope.success) notFound();
  const siteId = scope.data;
  const site = await drafts.readSite(siteId);
  if (!site) notFound();
  const list = await drafts.listPages(siteId);
  let payload: string;
  try {
    const [appearance, ...pages] = await Promise.all([
      drafts.readBuilderRecord({ kind: "site", recordId: siteId, siteId }),
      ...list.map(async ({ id, slug }) => {
        const [saved, original] = await Promise.all([
          drafts.readBuilderRecord({ kind: "page", recordId: id, siteId }),
          drafts.readPage({ pageId: id, siteId }),
        ]);
        if (
          !original ||
          original.slug !== slug ||
          (saved && saved.basePageRevision !== original.revision)
        )
          return null;
        if (saved) {
          if (saved.record.kind !== "page") throw new Error("Unexpected design");
          const design = saved.record.page;
          return {
            design,
            document: {
              layout: "flow" as const,
              placements: [],
              schemaVersion: 1 as const,
              title: design.document.title,
            },
            id,
            sections: [],
            slug,
          };
        }
        return { document: original.document, id, sections: original.sections, slug };
      }),
    ] as const);
    if (pages.some((page) => !page))
      return Response.json(
        { error: "The site changed during export. Retry from site settings." },
        { headers: noStore, status: 409 },
      );
    if (appearance && appearance.record.kind !== "site") throw new Error("Unexpected site design");
    const active = pages.filter((page) => page !== null);
    const resources = includesContent ? await exportSiteResources(siteId, active) : undefined;
    payload = JSON.stringify(
      createPageForgeTransfer(
        {
          builderTheme: appearance?.record.kind === "site" ? appearance.record.theme : undefined,
          pages: active,
          resources,
          settings: site.settings,
        },
        includesContent,
      ),
    );
  } catch (error) {
    return exportFailure(error);
  }
  if (new TextEncoder().encode(payload).length > pageForgeTransferByteLimit)
    return exportFailure(new ExportTooLarge());
  return new Response(payload, {
    headers: {
      ...noStore,
      "Content-Disposition": `attachment; filename="pageforge-${includesContent ? "content" : "config"}.json"`,
      "Content-Type": "application/json; charset=utf-8",
      "X-Content-Type-Options": "nosniff",
    },
  });
}

export async function GET(_request: Request, context: Context) {
  return download(context, false);
}

export async function POST(request: Request, context: Context) {
  if (!sameOrigin(request)) return new Response(null, { status: 403 });
  const form = await request.formData().catch(() => null);
  if (form?.get("includeContent") !== "yes")
    return Response.json({ error: "Confirm the content export." }, { status: 400 });
  return download(context, true);
}
