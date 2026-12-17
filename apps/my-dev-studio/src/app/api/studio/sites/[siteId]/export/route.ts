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
    payload = JSON.stringify(
      createPageForgeTransfer(
        {
          builderTheme: appearance?.record.kind === "site" ? appearance.record.theme : undefined,
          pages: pages.filter((page) => page !== null),
          settings: site.settings,
        },
        includesContent,
      ),
    );
  } catch {
    return Response.json(
      {
        error:
          "Could not export the saved designs. Check the site links and retry from site settings.",
      },
      { headers: noStore, status: 503 },
    );
  }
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
