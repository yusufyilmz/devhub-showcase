import { notFound } from "next/navigation";

import { sameOrigin } from "@shared/auth";
import { createPageForgeTransfer, pageForgeTransferByteLimit } from "@shared/pageforge/transfer";
import { pageForgeIdSchema } from "@shared/types";

import { requirePageForgeBuilder } from "@/features/pageforge/access/builder-access";

const noStore = { "Cache-Control": "private, no-store" };

type Context = { params: Promise<{ siteId: string }> };

async function download(context: Context, includesContent: boolean) {
  const drafts = await requirePageForgeBuilder();
  const scope = pageForgeIdSchema.safeParse((await context.params).siteId);
  if (!scope.success) notFound();
  const siteId = scope.data;
  const site = await drafts.readSite(siteId);
  if (!site) notFound();
  const list = await drafts.listPages(siteId);
  const pages = await Promise.all(
    list.map(async ({ id }) => {
      const page = await drafts.readPage({ pageId: id, siteId });
      return page && { document: page.document, id, sections: page.sections, slug: page.slug };
    }),
  );
  if (pages.some((page) => !page))
    return Response.json(
      { error: "The site changed during export. Retry from site settings." },
      { headers: noStore, status: 409 },
    );
  // The v1 transfer schema cannot represent grouped pages or site design records.
  try {
    const designs = await Promise.all([
      drafts.readBuilderRecord({ kind: "site", recordId: siteId, siteId }),
      ...list.map(({ id }) => drafts.readBuilderRecord({ kind: "page", recordId: id, siteId })),
    ]);
    if (designs.some((design) => design !== null))
      return Response.json(
        {
          error:
            "This site has a saved Page Builder design that the export format cannot preserve. No file was created.",
        },
        { headers: noStore, status: 409 },
      );
  } catch {
    return Response.json(
      { error: "Could not check saved designs. Retry from site settings." },
      { headers: noStore, status: 503 },
    );
  }
  const payload = JSON.stringify(
    createPageForgeTransfer(
      { pages: pages.filter((page) => page !== null), settings: site.settings },
      includesContent,
    ),
  );
  if (new TextEncoder().encode(payload).length > pageForgeTransferByteLimit)
    return Response.json(
      { error: "The export exceeds 500 KB." },
      { headers: noStore, status: 413 },
    );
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
