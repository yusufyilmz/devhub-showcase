import { notFound } from "next/navigation";

import { sameOrigin } from "@shared/auth";
import { pageForgeIdSchema } from "@shared/lib/schemas/pageforge";
import {
  createPageForgeTransfer,
  pageForgeTransferByteLimit,
} from "@shared/lib/services/pageforge-transfer";

import { requirePageForgeBuilder } from "@/services/pageforge/builder-access";

type Context = { params: Promise<{ siteId: string }> };

async function download(context: Context, includesContent: boolean) {
  const repository = await requirePageForgeBuilder();
  const scope = pageForgeIdSchema.safeParse((await context.params).siteId);
  if (!scope.success) notFound();
  const siteId = scope.data;
  const site = await repository.readSite(siteId);
  if (!site) notFound();
  const list = await repository.listPages(siteId);
  const pages = await Promise.all(
    list.map(async ({ id }) => {
      const page = await repository.readPage({ pageId: id, siteId });
      return page && { document: page.document, id, sections: page.sections, slug: page.slug };
    }),
  );
  if (pages.some((page) => !page))
    return Response.json(
      { error: "The site changed during export. Retry from site settings." },
      { status: 409 },
    );
  const payload = JSON.stringify(
    createPageForgeTransfer(
      { pages: pages.filter((page) => page !== null), settings: site.settings },
      includesContent,
    ),
  );
  const noStore = { "Cache-Control": "private, no-store" };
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
